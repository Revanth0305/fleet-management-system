$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$runtimeRoot = Join-Path $repoRoot '.runtime\local'
$targets = @(
    @{ Name = 'backend'; Marker = 'fleet-management-backend-' },
    @{ Name = 'frontend'; Marker = '\vite\bin\vite.js' }
)
foreach ($target in $targets) {
    $pidFile = Join-Path $runtimeRoot ("{0}.pid" -f $target.Name)
    if (-not (Test-Path -LiteralPath $pidFile)) { continue }
    $targetPidNumber = 0
    if (-not [int]::TryParse((Get-Content -LiteralPath $pidFile -Raw).Trim(), [ref]$targetPidNumber)) { throw "Invalid process id in $pidFile" }
    $processInfo = Get-CimInstance Win32_Process -Filter "ProcessId = $targetPidNumber" -ErrorAction SilentlyContinue
    if ($processInfo) {
        $expectedName = if ($target.Name -eq 'backend') { 'java.exe' } else { 'node.exe' }
        if ($processInfo.Name -eq $expectedName -and $processInfo.CommandLine -like "*$($target.Marker)*") {
            Stop-Process -Id $targetPidNumber -Force
            Write-Output ("Stopped local {0} process {1}." -f $target.Name, $targetPidNumber)
        } else {
            Write-Warning ("PID {0} no longer matches the expected local {1} process; left it running." -f $targetPidNumber, $target.Name)
        }
    }
    Remove-Item -LiteralPath $pidFile -Force
}
