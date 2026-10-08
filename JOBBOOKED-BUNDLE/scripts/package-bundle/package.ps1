param([string]$Source = "$PSScriptRoot\..\..", [string]$Output = "$PSScriptRoot\..\..\..\JOBBOOKED-BUNDLE.zip")
$root = Resolve-Path $Source
if (Test-Path $Output) { Remove-Item $Output -Force }
Compress-Archive -Path (Join-Path $root '*') -DestinationPath $Output -Force
Write-Host "Created: $Output"
