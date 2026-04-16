const RECORDS_KEY = 'mathquest_records';

const DEFAULT_RECORDS = {
  arithmetic: null,
  algebra: null,
  geometry: null,
};

export function getRecords() {
  try {
    const raw = localStorage.getItem(RECORDS_KEY);
    return raw ? JSON.parse(raw) : { ...DEFAULT_RECORDS };
  } catch {
    return { ...DEFAULT_RECORDS };
  }
}

// stars  — лучший результат (правильных из 10)
// diamonds — сколько раз раздел пройден
export function saveRecord(sectionId, score) {
  const records = getRecords();
  const current = records[sectionId];
  const date = new Date()
    .toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
    .replace('.', '');
  records[sectionId] = {
    stars:    current ? Math.max(current.stars, score) : score,
    diamonds: current ? current.diamonds + 1 : 1,
    date,
  };
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
}

export function resetRecords() {
  localStorage.setItem(RECORDS_KEY, JSON.stringify({ ...DEFAULT_RECORDS }));
}
