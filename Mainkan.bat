@echo off
title Throwback - server (tutup jendela ini untuk berhenti)
cd /d "%~dp0"
echo.
echo   THROWBACK: Recount Text
echo   Buka di browser:  http://localhost:8795
echo   (Jangan buka alamat http://[::]:8795 - itu tidak bisa dibuka di Windows.)
echo   Tutup jendela ini untuk menghentikan game.
echo.
start "" http://localhost:8795
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8795 --bind 127.0.0.1
) else (
  py -m http.server 8795 --bind 127.0.0.1
)
pause
