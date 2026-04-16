import React, { useState, useEffect, useCallback } from 'react';
import './AlgebraSection.css';
import { playCorrect, playWrong } from '../../utils/sounds';
import { addStars, addDiamonds, completeSection } from '../../utils/progress';
import { saveRecord } from '../../utils/records';

// ─── Генератор уравнений ───────────────────────────────────────────
function generateTask(mode) {
  const types = mode === 'addSub' ? ['add', 'sub'] : ['mul', 'div'];
  const type = types[Math.floor(Math.random() * types.length)];

  let question, answer;

  if (type === 'add') {
    answer = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    question = `? + ${b} = ${answer + b}`;
  } else if (type === 'sub') {
    const a = Math.floor(Math.random() * 9) + 5;
    answer = Math.floor(Math.random() * (a - 1)) + 1;
    question = `${a} - ? = ${a - answer}`;
  } else if (type === 'mul') {
    const b = Math.floor(Math.random() * 5) + 2;
    answer = Math.floor(Math.random() * 5) + 2;
    question = `? × ${b} = ${answer * b}`;
  } else {
    answer = Math.floor(Math.random() * 5) + 2;
    const b = Math.floor(Math.random() * 5) + 2;
    question = `${answer * b} ÷ ? = ${b}`;
  }

  const wrong = new Set();
  while (wrong.size < 3) {
    const delta = Math.floor(Math.random() * 5) + 1;
    const w = Math.random() > 0.5 ? answer + delta : answer - delta;
    if (w !== answer && w > 0) wrong.add(w);
  }
  const choices = [...wrong, answer].sort(() => Math.random() - 0.5);

  return { question, answer, choices };
}

const CORRECT_MSGS = [
  '🎉 Правильно! Ты нашёл x!',
  '⛏️ Отлично! Стив доволен!',
  '💎 Верно! Молодец!',
  '🏆 Супер! Так держать!',
];
const WRONG_MSGS = [
  '🤔 Не то... Попробуй ещё!',
  '😅 Почти! Думай внимательнее!',
  '💪 Не страшно, давай снова!',
];

const TOTAL_TASKS = 10;

const MODES = [
  {
    id: 'addSub',
    emoji: '➕➖',
    title: 'Сложение и\nвычитание',
    desc: '? + 3 = 7\n8 - ? = 5',
    color: '#7cb640',
  },
  {
    id: 'mulDiv',
    emoji: '✖️➗',
    title: 'Умножение и\nделение',
    desc: '? × 3 = 12\n15 ÷ ? = 3',
    color: '#d9844a',
  },
];

function AlgebraSection({ onBack }) {
  const [mode, setMode] = useState(null); // null = экран выбора
  const [task, setTask] = useState(null);
  const [taskNum, setTaskNum] = useState(0);
  const [stars, setStars] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [message, setMessage] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [blocks, setBlocks] = useState(0);

  const nextTask = useCallback(() => {
    if (!mode) return;
    setTask(generateTask(mode));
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
        completeSection('algebra');
        saveRecord('algebra', newStars);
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
      <div className="algebra-screen">
        <div className="arith-topbar" style={{ maxWidth: 600, width: '100%', marginBottom: 32 }}>
          <button className="mc-button red" style={{ fontSize: 9, padding: '8px 12px' }} onClick={onBack}>
            ← Меню
          </button>
          <div style={{ fontSize: 10, color: '#4a90d9', letterSpacing: 2 }}>АЛГЕБРА</div>
          <div />
        </div>

        <div className="steve-area">
          <div className="steve-char">🧍</div>
          <div className="steve-bubble correct">Выбери что будем решать!</div>
        </div>

        <div className="algebra-hint" style={{ marginBottom: 24 }}>Выбери раздел:</div>

        <div className="mode-grid">
          {MODES.map((m) => (
            <div
              key={m.id}
              className="mode-card pixel-border"
              style={{ '--mode-color': m.color }}
              onClick={() => setMode(m.id)}
            >
              <div className="mode-emoji">{m.emoji}</div>
              <div className="mode-title">
                {m.title.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}
              </div>
              <div className="mode-desc">
                {m.desc.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}
              </div>
              <button className="mc-button" style={{ marginTop: 14, fontSize: 10, background: m.color }}>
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
      <div className="algebra-screen">
        <div className="game-over pixel-border">
          <div className="go-title">Квест завершён!</div>
          <div className="go-house">🏠</div>
          <div className="go-score">⭐ {stars} / {TOTAL_TASKS}</div>
          <div className="go-msg">
            {percent === 100 && 'Идеально! Ты настоящий математик! 🎉'}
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

  // ── Игровой экран ──
  if (!task) return null;

  return (
    <div className="algebra-screen">
      <div className="arith-topbar">
        <button className="mc-button red" style={{ fontSize: 9, padding: '8px 12px' }} onClick={() => setMode(null)}>
          ← Назад
        </button>
        <div className="arith-progress">Задача {taskNum + 1} / {TOTAL_TASKS}</div>
        <div className="arith-stars">⭐ {stars}</div>
      </div>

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

      <div className={`steve-area ${feedback === 'correct' ? 'bounce' : feedback === 'wrong' ? 'shake' : ''}`}>
        <div className="steve-char">🧍</div>
        {message && <div className={`steve-bubble ${feedback}`}>{message}</div>}
      </div>

      <div className="algebra-hint">Найди число вместо ❓</div>

      <div className="task-card pixel-border">
        <div className="task-question">{task.question}</div>
      </div>

      <div className="choices-grid">
        {task.choices.map((choice, i) => {
          let cls = 'choice-btn pixel-border';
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
    </div>
  );
}

export default AlgebraSection;
