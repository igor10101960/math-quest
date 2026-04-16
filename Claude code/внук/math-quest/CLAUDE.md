# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Math Quest** — образовательная веб-игра для мальчика 7 лет в стиле Minecraft. Стив строит дом, решая математические задачи. Стек: React 18 (CRA), CSS, Web Audio API, localStorage.

## Commands

```bash
# Запуск в режиме разработки
npm start

# Сборка продакшн
npm run build
```

Также есть `start.sh` / `start.bat` для быстрого запуска.

## Architecture

Навигация реализована через единственный `useState('home')` в [App.jsx](src/App.jsx) — без роутера. Экраны переключаются пропом `onNavigate`.

**Структура:**
- `src/screens/HomeScreen.jsx` — главный экран: статистика игрока, выбор раздела, блокировка разделов
- `src/sections/Arithmetic/` — сложение/вычитание до 100, умножение/деление; 10 задач, 4 варианта ответа, автогенерация
- `src/sections/Algebra/` — нахождение неизвестного (`? + 3 = 7`, `? × 3 = 12`); режим выбирается перед стартом
- `src/sections/Geometry/` — 3 режима: назови фигуру / посчитай стороны / найди по названию; фигуры рисуются SVG
- `src/components/HouseProgress.jsx` — прогресс-бар в виде кирпичей
- `src/utils/progress.js` — весь прогресс (stars, level, diamonds, completed[]) хранится в `localStorage` под ключом `mathquest_progress`
- `src/utils/sounds.js` — звуки генерируются через Web Audio API (без файлов); синглтон `window._audioCtx`

**Логика разблокировки разделов** — в `isSectionUnlocked()` ([progress.js](src/utils/progress.js)):
- Арифметика — всегда открыта
- Алгебра — после завершения Арифметики
- Геометрия — после завершения Алгебры

Уровень игрока считается автоматически: `level = Math.floor(stars / 10) + 1`.
