import React from 'react';
import './RecordsScreen.css';
import { getRecords } from '../utils/records';

const SECTIONS = [
  { id: 'arithmetic', emoji: '➕', title: 'Арифметика' },
  { id: 'algebra',    emoji: '❓', title: 'Алгебра'    },
  { id: 'geometry',   emoji: '🔷', title: 'Геометрия'  },
];

function RecordsScreen({ onBack }) {
  const records = getRecords();

  return (
    <div className="records-screen">
      <div className="records-topbar">
        <button
          className="mc-button red"
          style={{ fontSize: 9, padding: '8px 12px' }}
          onClick={onBack}
        >
          ← Меню
        </button>
        <div className="records-title">🏆 РЕКОРДЫ</div>
        <div />
      </div>

      <div className="steve-area">
        <div className="steve-char">🧍</div>
        <div className="steve-bubble correct">Твои лучшие результаты!</div>
      </div>

      <div className="rec-table pixel-border">
        {/* Заголовок */}
        <div className="rec-header">
          <div className="rec-cell rec-col-section">Раздел</div>
          <div className="rec-cell rec-col-stars">⭐</div>
          <div className="rec-cell rec-col-diamonds">💎</div>
          <div className="rec-cell rec-col-date">Дата</div>
        </div>
        <div className="rec-divider" />

        {/* Строки */}
        {SECTIONS.map((section, idx) => {
          const rec = records[section.id];
          return (
            <div key={section.id} className={`rec-row ${idx % 2 === 1 ? 'rec-row-alt' : ''}`}>
              <div className="rec-cell rec-col-section">
                <span className="rec-emoji">{section.emoji}</span>
                {section.title}
              </div>
              <div className="rec-cell rec-col-stars">
                {rec ? rec.stars : '—'}
              </div>
              <div className="rec-cell rec-col-diamonds">
                {rec ? rec.diamonds : '—'}
              </div>
              <div className="rec-cell rec-col-date">
                {rec ? rec.date : '—'}
              </div>
            </div>
          );
        })}
      </div>

      <div className="records-hint">
        ⭐ лучший счёт &nbsp;|&nbsp; 💎 сколько раз пройдено
      </div>
    </div>
  );
}

export default RecordsScreen;
