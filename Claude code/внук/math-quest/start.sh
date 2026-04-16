#!/bin/bash

echo ""
echo "================================"
echo "   MATH QUEST — Запуск проекта"
echo "================================"
echo ""

# Проверяем Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js не установлен!"
  echo ""
  echo "Установите Node.js с сайта: https://nodejs.org"
  echo "Выберите версию LTS и установите."
  echo ""
  read -p "Нажмите Enter для выхода..."
  exit 1
fi

echo "✅ Node.js найден: $(node --version)"

# Устанавливаем зависимости если нужно
if [ ! -d "node_modules" ]; then
  echo ""
  echo "📦 Устанавливаем зависимости (один раз)..."
  npm install
fi

echo ""
echo "🚀 Запускаем Math Quest..."
echo "📌 Откройте браузер: http://localhost:3000"
echo ""

npm start
