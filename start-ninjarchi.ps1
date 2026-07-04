Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "   Starting NinjArchi Architecture AI     " -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

$scriptPath = $MyInvocation.MyCommand.Path
$rootDir = Split-Path $scriptPath

# --- Install Dependencies if needed ---
$backendModules = Join-Path $rootDir "ninjarchi-showcase-app\backend\node_modules"
$frontendModules = Join-Path $rootDir "ninjarchi-showcase-app\frontend\node_modules"

if (-not (Test-Path $backendModules)) {
  Write-Host "--> Installing Backend dependencies..." -ForegroundColor Yellow
  Push-Location (Join-Path $rootDir "ninjarchi-showcase-app\backend")
  npm install
  Pop-Location
}

if (-not (Test-Path $frontendModules)) {
  Write-Host "--> Installing Frontend dependencies..." -ForegroundColor Yellow
  Push-Location (Join-Path $rootDir "ninjarchi-showcase-app\frontend")
  npm install
  Pop-Location
}

# --- Check for .env ---
$envFile = Join-Path $rootDir ".env"
if (-not (Test-Path $envFile)) {
  Write-Host ""
  Write-Host "WARNING: No .env file found at $envFile" -ForegroundColor Red
  Write-Host "Copy .env.example to .env and add your GEMINI_API_KEY." -ForegroundColor Red
  Write-Host "  cp .env.example .env" -ForegroundColor Gray
  Write-Host ""
}

# --- Start Services ---
Write-Host "--> Starting Node.js Backend (Port 3001)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$rootDir\ninjarchi-showcase-app\backend'; npm start`""

# Wait a brief moment to ensure backend starts port mapping first
Start-Sleep -Seconds 2

Write-Host "--> Starting React Frontend (Vite)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$rootDir\ninjarchi-showcase-app\frontend'; npm run dev`""

Write-Host ""
Write-Host "✅ NinjArchi successfully launched in separate windows!" -ForegroundColor Green
Write-Host "Backend API: http://localhost:3001" -ForegroundColor Gray
Write-Host "Frontend UI: http://localhost:5173" -ForegroundColor Gray
Write-Host ""
Write-Host "You can close this window at any time. To stop the application, close the two newly opened PowerShell windows." -ForegroundColor Gray
