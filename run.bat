@echo off
cd /d "%~dp0"
echo Checking for Node.js...
where node >nul 2>nul || (
  echo.
  echo Node.js is not installed or not in PATH.
  echo Please install from https://nodejs.org and try again.
  pause
  exit /b 1
)
echo Installing dependencies...
call npm install
if errorlevel 1 (
  echo npm install failed.
  pause
  exit /b 1
)
echo.
echo Starting RapidAid...
start "" "http://localhost:5173"
call npm run dev
pause
