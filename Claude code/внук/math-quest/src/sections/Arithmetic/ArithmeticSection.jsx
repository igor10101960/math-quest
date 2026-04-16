import React, { useState, useEffect, useCallback } from 'react';
import './ArithmeticSection.css';
import { playCorrect, playWrong } from '../../utils/sounds';
import { addStars, addDiamonds, completeSection } from '../../utils/progress';
import { saveRecord } from '../../utils/records';

// ─── Генератор задач ───────────────────────────────────────────────
function generateTask(level) {
  const ops = level < 3 ? ['+', '-'] : ['+', '-', '×', '÷'];
  const op = ops[Math.floor(Math.random() * ops.length)];

  let a, b, answer;

  if (op === '+') {
    a = Math.floor(Math.random() * (level < 2 ? 10 : 50)) + 1;
    b = Math.floor(Math.random() * (level < 2 ? 10 : 50)) + 1;
    answer = a + b;
  } else if (op === '-') {
    a = Math.floor(Math.random() * (level < 2 ? 10 : 50)) + 2;
    b = Math.floor(Math.random() * (a - 1)) + 1;
    answer = a - b;
  } else if (op === '×') {
    a = Math.floor(Math.random() * 9) + 2;
    b = Math.floor(Math.random() * 9) + 2;
    answer = a * b;
  } else {
    b = Math.floor(Math.random() * 9) + 2;
    answer = Math.floor(Math.random() * 9) + 2;
    a = b * answer;
  }

  // 4 варианта ответа
  const wrong = new Set();
  while (wrong.size < 3) {
    const delta = Math.floor(Math.random() * 10) + 1;
    const w = Math.random() > 0.5 ? answer + delta : answer - delta;
    if (w !== answer && w > 0) wrong.add(w);
  }
  const choices = [...wrong, answer].sort(() => Math.random() - 0.5);

  return { a, b, op, answer, choices };
}

// ─── Сообщения Стива ───────────────────────────────────────────────
const CORRECT_MSGS = [
  'Отлично! 🎉 Кирпич добавлен!',
  'Супер! ⛏️ Так держать!',
  'Правильно! 💎 Молодец!',
  'Wow! 🏆 Ты крутой!',
  'Верно! 🧱 Дом растёт!',
];
const WRONG_MSGS = [
  'Ой, не то... Попробуй ещё! 😅',
  'Почти! Думай внимательнее 🤔',
  'Не страшно, попробуем снова! 💪',
];

const TOTAL_TASKS = 10;
const STARS_PER_CORRECT = 1;

// ─── Компонент ────────────────────────────────────────────────────
function ArithmeticSection({ onBack }) {
  const [level] = useState(1);
  const [task, setTask] = useState(null);
  const [taskNum, setTaskNum] = useState(0);
  const [stars, setStars] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong'
  const [message, setMessage] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [houseBlocks, setHouseBlocks] = useState(0);

  const nextTask = useCallback(() => {
    setTask(generateTask(level));
    setSelected(null);
    setFeedback(null);
    setMessage('');
  }, [level]);

  useEffect(() => {
    nextTask();
  }, [nextTask]);

  function handleAnswer(choice) {
    if (selected !== null) return;
    setSelected(choice);
    const isCorrect = choice === task.answer;
    const newStars = isCorrect ? stars + 1 : stars;

    if (choice === task.answer) {
      playCorrect();
      setFeedback('correct');
      setStars(s => s + STARS_PER_CORRECT);
      setHouseBlocks(b => Math.min(b + 1, TOTAL_TASKS));
      setMessage(CORRECT_MSGS[Math.floor(Math.random() * CORRECT_MSGS.length)]);
      addStars(STARS_PER_CORRECT); // сохраняем сразу
    } else {
      playWrong();
      setFeedback('wrong');
      setMessage(WRONG_MSGS[Math.floor(Math.random() * WRONG_MSGS.length)]);
    }

    setTimeout(() => {
      if (taskNum + 1 >= TOTAL_TASKS) {
        addDiamonds(1); // алмаз за прохождение раздела
        completeSection('arithmetic');
        saveRecord('arithmetic', newStars);
        setGameOver(true);
      } else {
        setTaskNum(n => n + 1);
        nextTask();
      }
    }, 1500);
  }

  function restart() {
    setTaskNum(0);
    setStars(0);
    setHouseBlocks(0);
    setGameOver(false);
    nextTask();
  }

  if (!task) return null;

  // ── Экран завершения ──
  if (gameOver) {
    const percent = Math.round((stars / TOTAL_TASKS) * 100);
    return (
      <div className="arith-screen">
        <div className="game-over pixel-border">
          <div className="go-title">Квест завершён!</div>
          <div className="go-house">🏠</div>
          <div className="go-score">
            <span>⭐</span> {stars} / {TOTAL_TASKS}
          </div>
          <div className="go-msg">
            {percent === 100 && 'Идеально! Дом Стива построен! 🎉'}
            {percent >= 70 && percent < 100 && 'Отличная работа! Почти готово! 💪'}
            {percent >= 50 && percent < 70 && 'Неплохо! Тренируйся ещё! 🧱'}
            {percent < 50 && 'Попробуй ещё раз, ты справишься! ⛏️'}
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
  return (
    <div className="arith-screen">
      {/* Верхняя панель */}
      <div className="arith-topbar">
        <button className="mc-button red" style={{ fontSize: 9, padding: '8px 12px' }} onClick={onBack}>
          ← Меню
        </button>
        <div className="arith-progress">
          Задача {taskNum + 1} / {TOTAL_TASKS}
        </div>
        <div className="arith-stars">⭐ {stars}</div>
      </div>

      {/* Прогресс-бар (дом Стива) */}
      <div className="house-progress">
        <span className="house-label">Дом Стива:</span>
        <div className="house-blocks">
          {Array.from({ length: TOTAL_TASKS }).map((_, i) => (
            <div key={i} className={`house-block ${i < houseBlocks ? 'filled' : ''}`}>
              {i < houseBlocks ? '🧱' : '⬜'}
            </div>
          ))}
        </div>
      </div>

      {/* Персонаж */}
      <div className={`steve-area ${feedback === 'correct' ? 'bounce' : feedback === 'wrong' ? 'shake' : ''}`}>
        <div className="steve-char">🧍</div>
        {message && (
          <div className={`steve-bubble ${feedback}`}>
            {message}
          </div>
        )}
      </div>

      {/* Задача */}
      <div className="task-card pixel-border">
        <div className="task-question">
          {task.a} {task.op} {task.b} = ?
        </div>
      </div>

      {/* Варианты ответов */}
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

export default ArithmeticSection;
