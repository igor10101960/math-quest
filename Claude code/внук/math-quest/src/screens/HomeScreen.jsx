import React, { useState, useEffect } from 'react';
import './HomeScreen.css';
import { getProgress, isSectionUnlocked, resetProgress } from '../utils/progress';
import HouseProgress from '../components/HouseProgress';

const SECTIONS = [
  {
    id: 'arithmetic',
    emoji: '➕',
    title: 'Арифметика',
    description: 'Сложение, вычитание,\nумножение, деление',
    color: '#7cb640',
  },
  {
    id: 'algebra',
    emoji: '❓',
    title: 'Алгебра',
    description: 'Найди неизвестное число\n? + 3 = 7',
    color: '#4a90d9',
  },
  {
    id: 'geometry',
    emoji: '🔷',
    title: 'Геометрия',
    description: 'Фигуры, стороны\nи углы',
    color: '#d9844a',
  },
];

function HomeScreen({ onNavigate }) {
  const [progress, setProgress] = useState(getProgress());
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  function handleReset() {
    const fresh = resetProgress();
    setProgress(fresh);
    setShowConfirm(false);
  }

  return (
    <div className="home-screen">

      {/* Фото игрока */}
      <div className="player-photo-wrap">
        <img src="/vnuk.jpg" alt="Игрок" className="player-photo pixel-border" />
      </div>

      {/* Диалог подтверждения сброса */}
      {showConfirm && (
        <div className="confirm-overlay">
          <div className="confirm-dialog pixel-border">
            <div className="confirm-creeper">💥</div>
            <div className="confirm-title">Крипер взорвал дом Стива!</div>
            <div className="confirm-text">Начать всё заново?<br />Весь прогресс будет удалён.</div>
            <div className="confirm-buttons">
              <button className="mc-button red" onClick={handleReset}>
                ДА, начать заново
              </button>
              <button className="mc-button" onClick={() => setShowConfirm(false)}>
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Шапка */}
      <header className="home-header">
        <div className="steve-icon">🧱</div>
        <div className="header-text">
          <h1 className="game-title">MATH QUEST</h1>
          <p className="game-subtitle">Математический квест</p>
        </div>
        <div className="steve-icon">⛏️</div>
      </header>

      {/* Статистика игрока */}
      <div className="player-stats pixel-border">
        <div className="stat">
          <span className="stat-icon">⭐</span>
          <span className="stat-value">{progress.stars}</span>
          <span className="stat-label">Звёзды</span>
        </div>
        <div className="stat">
          <span className="stat-icon">🏆</span>
          <span className="stat-value">{progress.level}</span>
          <span className="stat-label">Уровень</span>
        </div>
        <div className="stat">
          <span className="stat-icon">💎</span>
          <span className="stat-value">{progress.diamonds}</span>
          <span className="stat-label">Алмазы</span>
        </div>
      </div>

      {/* Дом Стива */}
      <HouseProgress completed={progress.completed} />

      {/* Разделы */}
      <div className="sections-title">Выбери раздел:</div>
      <div className="sections-grid">
        {SECTIONS.map((section) => {
          const unlocked = isSectionUnlocked(section.id, progress);
          const done = progress.completed.includes(section.id);
          return (
            <div
              key={section.id}
              className={`section-card pixel-border ${!unlocked ? 'locked' : ''}`}
              style={{ '--section-color': section.color }}
              onClick={() => unlocked && onNavigate(section.id)}
            >
              {!unlocked && <div className="lock-overlay">🔒</div>}
              {done && <div className="done-overlay">✅</div>}
              <div className="section-emoji">{section.emoji}</div>
              <div className="section-title">{section.title}</div>
              <div className="section-desc">
                {section.description.split('\n').map((line, i) => (
                  <span key={i}>{line}<br /></span>
                ))}
              </div>
              {unlocked && (
                <button className="mc-button" style={{ marginTop: 12, fontSize: 10 }}>
                  {done ? 'ИГРАТЬ ЕЩЁ' : 'ИГРАТЬ'}
                </button>
              )}
              {!unlocked && (
                <div className="unlock-hint">
                  Пройди предыдущий раздел
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Нижняя плашка */}
      <footer className="home-footer">
        Реши задачи — помоги Стиву построить дом! 🏠
        <div className="footer-buttons">
          <button className="records-btn" onClick={() => onNavigate('records')}>
            🏆 Рекорды
          </button>
          <button className="reset-btn" onClick={() => setShowConfirm(true)}>
            🔄 Новая игра
          </button>
        </div>
      </footer>
    </div>
  );
}

export default HomeScreen;
