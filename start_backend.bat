@echo off
title FruitGuard Backend Server
cd /d "%~dp0backend"
echo ========================================================
echo Starting FruitGuard AI FastAPI Backend on port 8000...
echo ========================================================
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
pause
