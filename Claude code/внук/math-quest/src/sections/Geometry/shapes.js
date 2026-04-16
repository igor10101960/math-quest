// SVG фигуры в стиле Minecraft (пиксельные цвета)

export const SHAPES = [
  {
    id: 'circle',
    name: 'Круг',
    sides: 0,
    sidesLabel: '0 (нет углов)',
    svg: (color = '#4a90d9') => (
      `<circle cx="60" cy="60" r="50" fill="${color}" stroke="#000" stroke-width="4"/>`
    ),
  },
  {
    id: 'square',
    name: 'Квадрат',
    sides: 4,
    sidesLabel: '4',
    svg: (color = '#7cb640') => (
      `<rect x="10" y="10" width="100" height="100" fill="${color}" stroke="#000" stroke-width="4"/>`
    ),
  },
  {
    id: 'triangle',
    name: 'Треугольник',
    sides: 3,
    sidesLabel: '3',
    svg: (color = '#d94a4a') => (
      `<polygon points="60,8 110,112 10,112" fill="${color}" stroke="#000" stroke-width="4"/>`
    ),
  },
  {
    id: 'rectangle',
    name: 'Прямоугольник',
    sides: 4,
    sidesLabel: '4',
    svg: (color = '#d9844a') => (
      `<rect x="5" y="25" width="110" height="70" fill="${color}" stroke="#000" stroke-width="4"/>`
    ),
  },
  {
    id: 'rhombus',
    name: 'Ромб',
    sides: 4,
    sidesLabel: '4',
    svg: (color = '#9b59b6') => (
      `<polygon points="60,5 115,60 60,115 5,60" fill="${color}" stroke="#000" stroke-width="4"/>`
    ),
  },
  {
    id: 'pentagon',
    name: 'Пятиугольник',
    sides: 5,
    sidesLabel: '5',
    svg: (color = '#e67e22') => (
      `<polygon points="60,5 115,43 95,110 25,110 5,43" fill="${color}" stroke="#000" stroke-width="4"/>`
    ),
  },
];

export const SHAPE_COLORS = ['#4a90d9', '#7cb640', '#d94a4a', '#d9844a', '#9b59b6', '#e67e22'];

export function ShapeSVG({ shapeId, color, size = 120 }) {
  const shape = SHAPES.find(s => s.id === shapeId);
  if (!shape) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120"
      dangerouslySetInnerHTML={{ __html: shape.svg(color) }}
    />
  );
}
