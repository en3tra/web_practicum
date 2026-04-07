import type { ActivityLevel } from '../store/types';

export const ACTIVITY_COEFFICIENTS: Record<ActivityLevel, number> = {
  min: 1.2,
  low: 1.375,
  mid: 1.55,
  high: 1.7,
  'very-high': 1.9,
};

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  min: 'Минимальная',
  low: 'Низкая',
  mid: 'Средняя',
  high: 'Высокая',
  'very-high': 'Очень высокая',
};

export const ACTIVITY_DESCRIPTIONS: Record<ActivityLevel, string> = {
  min: 'Сидячая работа, отсутствие физических нагрузок',
  low: 'Редкие, нерегулярные тренировки, активность в быту',
  mid: 'Тренировки 3-5 раз в неделю',
  high: 'Тренировки 6-7 раз в неделю',
  'very-high': 'Больше 6 тренировок в неделю и физическая работа',
};

export const AGE_MIN = 0;
export const AGE_MAX = 150;
export const HEIGHT_MIN = 0;
export const WEIGHT_MIN = 0;
export const HEIGHT_MAX = 220;
export const WEIGHT_MAX = 400;