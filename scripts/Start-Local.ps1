param([string]$DatabasePath)
$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$runtimeRoot = Join-Path $repoRoot '.runtime\local'
if ($DatabasePath) { $env:FLEET_DB_PATH = $DatabasePath }
New-Item -ItemType Directory -Force -Path $runtimeRoot | Out-Null

$viteScript = Join-Path $repoRoot 'frontend\node_modules\vite\bin\vite.js'
if (-not (Test-Path -LiteralPath $viteScript)) {
    & npm.cmd --prefix (Join-Path $repoRoot 'frontend') ci
    if ($LASTEXITCODE -ne 0) { throw 'Frontend dependency installation failed.' }
}

& (Join-Path $repoRoot 'backend\gradlew.bat') -p (Join-Path $repoRoot 'backend') bootJar --no-daemon
if ($LASTEXITCODE -ne 0) { throw 'Backend build failed.' }

$jar = Get-ChildItem -LiteralPath (Join-Path $repoRoot 'backend\build\libs') -Filter '*.jar' |
    Where-Object { $_.Name -notlike '*-plain.jar' } |
    Sort-Object LastWriteTime -Descending |
    Select-Object -First 1
if (-not $jar) { throw 'Executable backend JAR was not produced.' }

$java = (Get-Command java.exe -ErrorAction Stop).Source
$node = (Get-Command node.exe -ErrorAction Stop).Source
$api = Start-Process -FilePath $java -ArgumentList @('-jar', ('"{0}"' -f $jar.FullName)) -WorkingDirectory $repoRoot -WindowStyle Hidden -RedirectStandardOutput (Join-Path $runtimeRoot 'backend.log') -RedirectStandardError (Join-Path $runtimeRoot 'backend-error.log') -PassThru
$web = Start-Process -FilePath $node -ArgumentList @(('"{0}"' -f $viteScript), '--host', '127.0.0.1') -WorkingDirectory (Join-Path $repoRoot 'frontend') -WindowStyle Hidden -RedirectStandardOutput (Join-Path $runtimeRoot 'frontend.log') -RedirectStandardError (Join-Path $runtimeRoot 'frontend-error.log') -PassThru
Set-Content -LiteralPath (Join-Path $runtimeRoot 'backend.pid') -Value $api.Id
Set-Content -LiteralPath (Join-Path $runtimeRoot 'frontend.pid') -Value $web.Id

$deadline = [DateTime]::UtcNow.AddSeconds(45)
$apiReady = $false
$webReady = $false
while ([DateTime]::UtcNow -lt $deadline -and (-not $apiReady -or -not $webReady)) {
    if (-not $api.HasExited) { try { Invoke-WebRequest -Uri 'http://127.0.0.1:8080/api/v1/vehicles' -TimeoutSec 2 | Out-Null; $apiReady = $true } catch {} }
    if (-not $web.HasExited) { try { Invoke-WebRequest -Uri 'http://127.0.0.1:5173' -TimeoutSec 2 | Out-Null; $webReady = $true } catch {} }
    Start-Sleep -Milliseconds 500
}
if (-not $apiReady -or -not $webReady) { throw "Local services did not both become ready. Check logs in $runtimeRoot and use scripts/Stop-Local.ps1." }
Write-Output 'Fleet Management System is running locally.'
Write-Output 'Frontend: http://127.0.0.1:5173'
Write-Output 'Backend:  http://127.0.0.1:8080'
$databaseBase = if ($env:FLEET_DB_PATH) { $env:FLEET_DB_PATH } else { '.\data\fleet-management' }
Write-Output ("Local data file: {0}.mv.db" -f $databaseBase)
Write-Output 'Stop with: .\scripts\Stop-Local.ps1'
