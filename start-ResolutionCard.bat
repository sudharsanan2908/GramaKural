@echo off
title Grama Kural - ResolutionCard (Port 5179)
cd /d "%~dp0"

echo ==================================================
echo   Starting ResolutionCard on http://localhost:5179
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

set "VITE_STANDALONE_PAGE=ResolutionCard"
echo Launching Vite dev server and opening browser...
call npx vite --host localhost --port 5179 --open
pause
