@echo off
title DevPath Learning Platform
color 0A

echo.
echo  ========================================================
echo    DevPath Learning Platform  ^|  Starting...
echo  ========================================================
echo.

:: Check Docker
docker --version >nul 2>&1
if %errorlevel% neq 0 (
  echo  [ERROR] Docker Desktop not found.
  echo.
  echo  Install Docker Desktop from: https://www.docker.com/products/docker-desktop
  echo  Then run this script again.
  echo.
  pause
  exit /b 1
)

:: Check Docker daemon is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
  echo  [ERROR] Docker Desktop is not running.
  echo.
  echo  Please start Docker Desktop and try again.
  echo.
  pause
  exit /b 1
)

echo  [OK] Docker Desktop is running
echo.
echo  Starting services...
echo   * React UI        -^>  http://localhost:3000
echo   * Spring Boot API -^>  http://localhost:8080
echo   * Swagger UI      -^>  http://localhost:8080/swagger-ui.html
echo.
echo  Press Ctrl+C to stop all services.
echo.

docker-compose up --build

pause
