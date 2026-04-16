import React, { useState, useEffect, useCallback } from 'react';
import './GeometrySection.css';
import { SHAPES, SHAPE_COLORS, ShapeSVG } from './shapes';
import { playCorrect, playWrong } from '../../utils/sounds';
import { addStars, addDiamonds, completeSection } from '../../utils/progress';
import { saveRecord } from '../../utils/records';

// ─── Генераторы задач ──────────────────────────────────────────────

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function randomShape() {
  return SHAPES[Math.floor(Math.random() * SHAPES.length)];
}

function wrongNames(correctId) {
  return shuffle(SHAPES.filter(s => s.id !== correctId)).slice(0, 3).map(s => s.name);
}

// Режим 1: Назови фигуру
function genNameTask() {
  const shape = randomShape();
  const choices = shuffle([shape.name, ...wrongNames(shape.id)]);
  return { type: 'name', shapeId: shape.id, answer: shape.name, choices };
}

// Режим 2: Посчитай стороны
function genSidesTask() {
  const shape = randomShape();
  const correct = shape.sides;
  const wrong = new Set();
  while (wrong.size < 3) {
    const w = Math.floor(Math.random() * 6);
    if (w !== correct) wrong.add(w);
  }
  const choices = shuffle([correct, ...wrong]);
  return { type: 'sides', shapeId: shape.id, shapeName: shape.name, answer: correct, choices };
}

// Режим 3: Найди фигуру
function genFindTask() {
  const shape = randomShape();
  const wrongShapes = shuffle(SHAPES.filter(s => s.id !== shape.id)).slice(0, 3);
  const allOptions = shuffle([shape, ...wrongShapes]);
  return {
    type: 'find',
    shapeName: shape.name,
    answer: shape.id,
    options: allOptions.map((s, i) => ({ id: s.id, color: SHAPE_COLORS[i] })),
  };
}

const GENERATORS = {
  name: genNameTask,
  sides: genSidesTask,
  find: genFindTask,
};

// ─── Сообщения ─────────────────────────────────────────────────────
const CORRECT_MSGS = ['🎉 Верно! Молодец!', '⛏️ Отлично!', '💎 Правильно!', '🏆 Супер!'];
const WRONG_MSGS   = ['🤔 Не то... Ещё раз!', '😅 Думай внимательнее!', '💪 Давай снова!'];

const TOTAL_TASKS = 10;

// ─── Режимы ────────────────────────────────────────────────────────
const MODES = [
  { id: 'find',  emoji: '🔍', title: 'Найди\nфигуру',        desc: 'Прочитай название\nи найди фигуру',        color: '#d9844a' },
  { id: 'name',  emoji: '❓', title: 'Назови\nфигуру',       desc: 'Посмотри на фигуру\nи выбери её название', color: '#4a90d9' },
  { id: 'sides', emoji: '🔢', title: 'Посчитай\nстороны',    desc: 'Сколько сторон\nу этой фигуры?',          color: '#7cb640' },
];

// ─── Компонент ─────────────────────────────────────────────────────
function GeometrySection({ onBack }) {
  const [mode, setMode]       = useState(null);
  const [task, setTask]       = useState(null);
  const [taskNum, setTaskNum] = useState(0);
  const [stars, setStars]     = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [message, setMessage]   = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [blocks, setBlocks]     = useState(0);

  const nextTask = useCallback(() => {
    if (!mode) return;
    setTask(GENERATORS[mode]());
    setSelected(null);
    setFeedback(null);
    setMessage('');
  }, [mode]);

  useEffect(() => { if (mode) nextTask(); }, [mode, nextTask]);

  function handleAnswer(choice) {
    if (selected !== null) return;
    setSelected(choice);
    const isCorrect = choice === task.answer;
    const newStars = isCorrect ? stars + 1 : stars;

    if (choice === task.answer) {
      playCorrect();
      setFeedback('correct');
      setStars(s => s + 1);
      setBlocks(b => Math.min(b + 1, TOTAL_TASKS));
      setMessage(CORRECT_MSGS[Math.floor(Math.random() * CORRECT_MSGS.length)]);
      addStars(1);
    } else {
      playWrong();
      setFeedback('wrong');
      setMessage(WRONG_MSGS[Math.floor(Math.random() * WRONG_MSGS.length)]);
    }

    setTimeout(() => {
      if (taskNum + 1 >= TOTAL_TASKS) {
        addDiamonds(1);
        completeSection('geometry');
        saveRecord('geometry', newStars);
        setGameOver(true);
      } else {
        setTaskNum(n => n + 1);
        nextTask();
      }
    }, 1500);
  }

  function restart() {
    setMode(null);
    setTask(null);
    setTaskNum(0);
    setStars(0);
    setBlocks(0);
    setGameOver(false);
  }

  // ── Экран выбора режима ──
  if (!mode) {
    return (
      <div className="geo-screen">
        <div className="geo-topbar">
          <button className="mc-button red" style={{ fontSize: 9, padding: '8px 12px' }} onClick={onBack}>
            ← Меню
          </button>
          <div className="geo-section-title">ГЕОМЕТРИЯ</div>
          <div />
        </div>

        <div className="steve-area">
          <div className="steve-char">🧍</div>
          <div className="steve-bubble correct">Выбери что будем изучать!</div>
        </div>

        <div className="geo-mode-grid">
          {MODES.map((m) => (
            <div
              key={m.id}
              className="geo-mode-card pixel-border"
              style={{ '--mode-color': m.color }}
              onClick={() => setMode(m.id)}
            >
              <div className="geo-mode-emoji">{m.emoji}</div>
              <div className="geo-mode-title">
                {m.title.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
              </div>
              <div className="geo-mode-desc">
                {m.desc.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
              </div>
              <button className="mc-button" style={{ marginTop: 14, fontSize: 9, background: m.color, borderBottomColor: '#000', borderRightColor: '#000' }}>
                ИГРАТЬ
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── Экран завершения ──
  if (gameOver) {
    const percent = Math.round((stars / TOTAL_TASKS) * 100);
    return (
      <div className="geo-screen">
        <div className="game-over pixel-border">
          <div className="go-title">Квест завершён!</div>
          <div className="go-house">🏠</div>
          <div className="go-score">⭐ {stars} / {TOTAL_TASKS}</div>
          <div className="go-msg">
            {percent === 100 && 'Идеально! Ты знаешь все фигуры! 🎉'}
            {percent >= 70 && percent < 100 && 'Отличная работа! 💪'}
            {percent >= 50 && percent < 70 && 'Неплохо! Тренируйся ещё! 🧱'}
            {percent < 50 && 'Попробуй ещё раз! ⛏️'}
          </div>
          <div className="go-buttons">
            <button className="mc-button" onClick={restart}>🔄 Ещё раз</button>
            <button className="mc-button blue" onClick={onBack}>🏠 В меню</button>
          </div>
        </div>
      </div>
    );
  }

  if (!task) return null;

  // ── Игровой экран ──
  return (
    <div className="geo-screen">
      {/* Верхняя панель */}
      <div className="geo-topbar">
        <button className="mc-button red" style={{ fontSize: 9, padding: '8px 12px' }} onClick={() => setMode(null)}>
          ← Назад
        </button>
        <div className="geo-progress">Задача {taskNum + 1} / {TOTAL_TASKS}</div>
        <div className="geo-stars">⭐ {stars}</div>
      </div>

      {/* Прогресс дома */}
      <div className="house-progress">
        <span className="house-label">Дом Стива:</span>
        <div className="house-blocks">
          {Array.from({ length: TOTAL_TASKS }).map((_, i) => (
            <div key={i} className={`house-block ${i < blocks ? 'filled' : ''}`}>
              {i < blocks ? '🧱' : '⬜'}
            </div>
          ))}
        </div>
      </div>

      {/* Стив */}
      <div className={`steve-area ${feedback === 'correct' ? 'bounce' : feedback === 'wrong' ? 'shake' : ''}`}>
        <div className="steve-char">🧍</div>
        {message && <div className={`steve-bubble ${feedback}`}>{message}</div>}
      </div>

      {/* Задача */}
      <div className="geo-task-card pixel-border">

        {/* Режим 1: Назови фигуру */}
        {task.type === 'name' && (
          <>
            <div className="geo-question">Как называется эта фигура?</div>
            <div className="geo-shape-display">
              <ShapeSVG shapeId={task.shapeId} color={SHAPE_COLORS[0]} size={130} />
            </div>
          </>
        )}

        {/* Режим 2: Посчитай стороны */}
        {task.type === 'sides' && (
          <>
            <div className="geo-question">Сколько сторон у {task.shapeName === 'Круг' ? 'круга' : task.shapeName === 'Квадрат' ? 'квадрата' : task.shapeName === 'Треугольника' ? 'треугольника' : `фигуры "${task.shapeName}"`}?</div>
            <div className="geo-shape-display">
              <ShapeSVG shapeId={task.shapeId} color={SHAPE_COLORS[2]} size={130} />
            </div>
          </>
        )}

        {/* Режим 3: Найди фигуру */}
        {task.type === 'find' && (
          <div className="geo-question">Найди: <span className="geo-shape-name">{task.shapeName}</span></div>
        )}
      </div>

      {/* Варианты ответов */}

      {/* Режим 1 и 2: текстовые кнопки */}
      {(task.type === 'name' || task.type === 'sides') && (
        <div className="geo-choices-text">
          {task.choices.map((choice, i) => {
            let cls = 'geo-choice-text pixel-border';
            if (selected !== null) {
              if (choice === task.answer) cls += ' correct';
              else if (choice === selected) cls += ' wrong';
              else cls += ' dimmed';
            }
            return (
              <button key={i} className={cls} onClick={() => handleAnswer(choice)}>
                {choice}
              </button>
            );
          })}
        </div>
      )}

      {/* Режим 3: карточки с фигурами */}
      {task.type === 'find' && (
        <div className="geo-choices-shapes">
          {task.options.map((opt, i) => {
            let cls = 'geo-choice-shape pixel-border';
            if (selected !== null) {
              if (opt.id === task.answer) cls += ' correct';
              else if (opt.id === selected) cls += ' wrong';
              else cls += ' dimmed';
            }
            return (
              <button key={i} className={cls} onClick={() => handleAnswer(opt.id)}>
                <ShapeSVG shapeId={opt.id} color={opt.color} size={80} />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default GeometrySection;
