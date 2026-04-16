import React from 'react';
import './HouseProgress.css';

// Дом строится в 3 этапа:
// Этап 1 (Арифметика) — стены и дверь
// Этап 2 (Алгебра)    — крыша и окна
// Этап 3 (Геометрия)  — труба, флаг, готово!

function HouseProgress({ completed = [] }) {
  const stage = completed.length; // 0, 1, 2, 3

  return (
    <div className="house-wrap">
      <div className="house-label-top">Дом Стива</div>

      <div className="house">

        {/* Флаг — этап 3 */}
        <div className={`house-flag ${stage >= 3 ? 'visible' : ''}`}>
          <div className="flag-pole" />
          <div className="flag-cloth">⛏️</div>
        </div>

        {/* Труба — этап 3 */}
        <div className={`house-chimney ${stage >= 3 ? 'visible' : ''}`}>
          <div className="chimney-smoke">💨</div>
          <div className="chimney-body" />
        </div>

        {/* Крыша — этап 2 */}
        <div className={`house-roof ${stage >= 2 ? 'visible' : ''}`}>
          <div className="roof-triangle" />
        </div>

        {/* Стены — этап 1 */}
        <div className={`house-walls ${stage >= 1 ? 'visible' : ''}`}>
          <div className="wall-row">
            <div className="block wall" />
            <div className={`block window ${stage >= 2 ? 'lit' : ''}`}>
              {stage >= 2 ? '🪟' : ''}
            </div>
            <div className="block wall" />
            <div className={`block window ${stage >= 2 ? 'lit' : ''}`}>
              {stage >= 2 ? '🪟' : ''}
            </div>
            <div className="block wall" />
          </div>
          <div className="wall-row">
            <div className="block wall" />
            <div className="block wall" />
            <div className="block door">🚪</div>
            <div className="block wall" />
            <div className="block wall" />
          </div>
        </div>

        {/* Фундамент — всегда виден */}
        <div className="house-foundation">
          <div className="ground-row">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="block ground" />
            ))}
          </div>
        </div>

        {/* Пустой участок — этап 0 */}
        {stage === 0 && (
          <div className="house-empty">Реши задачи,<br />чтобы построить дом!</div>
        )}
      </div>

      {/* Подпись этапа */}
      <div className="house-stage-label">
        {stage === 0 && '🌱 Пустой участок'}
        {stage === 1 && '🧱 Стены готовы!'}
        {stage === 2 && '🏠 Крыша есть!'}
        {stage === 3 && '🎉 Дом построен!'}
      </div>
    </div>
  );
}

export default HouseProgress;
