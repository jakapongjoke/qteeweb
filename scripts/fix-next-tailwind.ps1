Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$ProjectRoot = "C:\dev\qteeweb"

Write-Host "[1/4] Stop stale Next.js node processes..."
$procs = Get-CimInstance Win32_Process | Where-Object {
  $_.Name -eq "node.exe" -and $_.CommandLine -like "*qteeweb*next*"
}

if ($procs) {
  $procs | ForEach-Object {
    Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue
  }
  Write-Host ("Stopped {0} process(es)." -f $procs.Count)
} else {
  Write-Host "No stale next process found."
}

Write-Host "[2/4] Remove Next dev cache/lock..."
$devPath = Join-Path $ProjectRoot ".next\dev"
if (Test-Path $devPath) {
  Remove-Item -Recurse -Force $devPath
  Write-Host "Removed $devPath"
} else {
  Write-Host "No .next/dev folder."
}

Write-Host "[3/4] Verify tailwindcss dependency..."
Push-Location $ProjectRoot
try {
  npm ls tailwindcss --depth=0
} finally {
  Pop-Location
}

Write-Host "[4/4] Start dev server..."
Push-Location $ProjectRoot
try {
  npm run dev
} finally {
  Pop-Location
}
