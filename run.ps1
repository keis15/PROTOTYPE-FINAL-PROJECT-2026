# RapidAid - Run script
Set-Location $PSScriptRoot

Write-Host "Checking for Node.js..." -ForegroundColor Cyan
$node = Get-Command node -ErrorAction SilentlyContinue
if (-not $node) {
    Write-Host "`nNode.js is not installed or not in PATH." -ForegroundColor Red
    Write-Host "Install from https://nodejs.org then run this script again.`n" -ForegroundColor Yellow
    exit 1
}

Write-Host "Installing dependencies..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "npm install failed." -ForegroundColor Red
    exit 1
}

Write-Host "`nStarting RapidAid (will open http://localhost:5173)..." -ForegroundColor Green
Start-Process "http://localhost:5173"
npm run dev
