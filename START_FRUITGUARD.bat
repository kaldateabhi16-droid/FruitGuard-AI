@echo off
title FruitGuard AI Launcher
echo ========================================================
echo          FRUITGUARD AI PLATFORM LAUNCHER
echo ========================================================
echo.
echo [1/2] Starting FastAPI Backend on http://localhost:8000 ...
start "FruitGuard Backend" cmd /c "%~dp0start_backend.bat"
timeout /t 3 /nobreak >nul

echo [2/2] Starting React Frontend on http://localhost:5173 ...
start "FruitGuard Frontend" cmd /c "%~dp0start_frontend.bat"
timeout /t 3 /nobreak >nul

echo Opening FruitGuard AI in your default web browser...
start http://localhost:5173

echo.
echo ========================================================
echo  FruitGuard AI is running! ??
echo  - Frontend: http://localhost:5173
echo  - Backend API: http://localhost:8000/docs
echo ========================================================
echo.
pause
