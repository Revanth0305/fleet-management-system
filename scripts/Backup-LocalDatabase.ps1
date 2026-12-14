param([Parameter(Mandatory = $true)][string]$Destination)
$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$source = Join-Path $repoRoot 'data\fleet-management.mv.db'
if (-not (Test-Path -LiteralPath $source -PathType Leaf)) { throw "Local database not found at $source" }
if (Test-Path -LiteralPath (Join-Path $repoRoot '.runtime\local\backend.pid')) { throw 'Stop the local app before copying its database: .\scripts\Stop-Local.ps1' }
$targetFolder = [System.IO.Path]::GetFullPath($Destination)
New-Item -ItemType Directory -Force -Path $targetFolder | Out-Null
$target = Join-Path $targetFolder 'fleet-management.mv.db'
Copy-Item -LiteralPath $source -Destination $target -Force
Write-Output "Database backup created at $target"
