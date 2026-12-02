@echo off
title Grama Kural - PhotoLightbox (Port 5177)
cd /d "%~dp0"

echo ==================================================
echo   Starting PhotoLightbox on http://localhost:5177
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

set "VITE_STANDALONE_PAGE=PhotoLightbox"
echo Launching Vite dev server and opening browser...
call npx vite --host localhost --port 5177 --open
pause
