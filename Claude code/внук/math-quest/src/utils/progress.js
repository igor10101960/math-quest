// Сохранение прогресса в localStorage

const KEY = 'mathquest_progress';

const DEFAULT = {
  stars: 0,
  level: 1,
  diamonds: 0,
  completed: [], // ['arithmetic', 'algebra', 'geometry']
};

export function getProgress() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? { ...DEFAULT, ...JSON.parse(saved) } : { ...DEFAULT };
  } catch {
    return { ...DEFAULT };
  }
}

export function saveProgress(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
}

export function addStars(count) {
  const p = getProgress();
  p.stars += count;
  p.level = Math.floor(p.stars / 10) + 1;
  saveProgress(p);
  return p;
}

export function addDiamonds(count) {
  const p = getProgress();
  p.diamonds += count;
  saveProgress(p);
  return p;
}

export function completeSection(sectionId) {
  const p = getProgress();
  if (!p.completed.includes(sectionId)) {
    p.completed.push(sectionId);
    saveProgress(p);
  }
  return p;
}

export function resetProgress() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
  return { ...DEFAULT };
}

export function isSectionUnlocked(sectionId, progress) {
  const p = progress || getProgress();
  if (sectionId === 'arithmetic') return true;
  if (sectionId === 'algebra') return p.completed.includes('arithmetic');
  if (sectionId === 'geometry') return p.completed.includes('algebra');
  return false;
}
