@echo off
chcp 65001 >nul
title Palien Server
cd /d "%~dp0"

set "NODE=%~dp0node\node.exe"
if exist "%NODE%" goto start
set "NODE=node"
where node >nul 2>nul
if not errorlevel 1 goto start

echo.
echo  ! Node.js was not found.
echo    Download palien-server-windows.zip from the Releases page (Node.js is included),
echo    or install Node.js 20 or newer from https://nodejs.org and run this file again.
echo.
pause
exit /b 1

:start
"%NODE%" palien-server.mjs %*
rem 0 = "stop" was typed, 2 = settings problem: restarting would not help
if %errorlevel%==0 goto end
if %errorlevel%==2 goto end
echo.
echo  The server closed unexpectedly. Restarting in 5 seconds...
timeout /t 5 >nul
goto start

:end
echo.
pause
