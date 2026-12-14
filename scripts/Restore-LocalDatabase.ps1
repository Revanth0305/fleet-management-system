param([Parameter(Mandatory = $true)][string]$BackupFile)
$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$source = (Resolve-Path -LiteralPath $BackupFile -ErrorAction Stop).Path
$target = Join-Path $repoRoot 'data\fleet-management.mv.db'
if (Test-Path -LiteralPath (Join-Path $repoRoot '.runtime\local\backend.pid')) { throw 'Stop the local app before restoring a database.' }
if (Test-Path -LiteralPath $target) { throw "Refusing to overwrite existing local data at $target. Back it up or move it first." }
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $target) | Out-Null
Copy-Item -LiteralPath $source -Destination $target
Write-Output "Database restored to $target"
