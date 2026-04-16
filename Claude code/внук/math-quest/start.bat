@echo off
chcp 65001 >nul

echo.
echo ================================
echo    MATH QUEST — Запуск проекта
echo ================================
echo.

:: Проверяем Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js не установлен!
    echo.
    echo Установите Node.js с сайта: https://nodejs.org
    echo Выберите версию LTS и установите.
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VER=%%i
echo ✅ Node.js найден: %NODE_VER%

:: Устанавливаем зависимости если нужно
if not exist "node_modules" (
    echo.
    echo 📦 Устанавливаем зависимости (один раз)...
    npm install
)

echo.
echo 🚀 Запускаем Math Quest...
echo 📌 Откройте браузер: http://localhost:3000
echo.

npm start
