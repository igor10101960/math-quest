// Генерация звуков через Web Audio API — без файлов

function getCtx() {
  if (!window._audioCtx) {
    window._audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return window._audioCtx;
}

function playTone(frequency, duration, type = 'sine', volume = 0.4) {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ctx.currentTime);
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

// ✅ Правильный ответ — восходящие ноты (до-ми-соль)
export function playCorrect() {
  const ctx = getCtx();
  const notes = [523, 659, 784]; // C5, E5, G5
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.25, 'sine', 0.4), i * 120);
  });
}

// ❌ Неправильный ответ — нисходящий сигнал
export function playWrong() {
  playTone(300, 0.15, 'sawtooth', 0.3);
  setTimeout(() => playTone(200, 0.25, 'sawtooth', 0.3), 150);
}
