@echo off
title FruitGuard Frontend Dev Server
cd /d "%~dp0frontend"
echo ========================================================
echo Starting FruitGuard React Frontend on port 5173...
echo ========================================================
npm run dev
pause
