import { AGE_MAX, AGE_MIN, HEIGHT_MIN, WEIGHT_MIN, HEIGHT_MAX, WEIGHT_MAX } from './constants';

export const validateAge = (value: number): string | undefined => {
  if (isNaN(value)) return 'Возраст обязателен';
  if (value < AGE_MIN) return `Возраст не может быть меньше ${AGE_MIN}`;
  if (value > AGE_MAX) return `Возраст не может быть больше ${AGE_MAX}`;
  return undefined;
};

export const validateHeight = (value: number): string | undefined => {
  if (isNaN(value)) return 'Рост обязателен';
  if (value < HEIGHT_MIN) return `Рост не может быть меньше ${HEIGHT_MIN}`;
  if (value > HEIGHT_MAX) return `Рост не может быть больше ${HEIGHT_MAX}`;
  return undefined;
};

export const validateWeight = (value: number): string | undefined => {
  if (isNaN(value)) return 'Вес обязателен';
  if (value < WEIGHT_MIN) return `Вес не может быть меньше ${WEIGHT_MIN}`;
  if (value > WEIGHT_MAX) return `Вес не может быть больше ${WEIGHT_MAX}`;
  return undefined;
};

export const normalizeAge = (value: number): number => {
  if (isNaN(value)) return 0;
  return Math.min(AGE_MAX, Math.max(AGE_MIN, value));
};

export const normalizeHeight = (value: number): number => {
  if (isNaN(value)) return 0;
  return Math.min(HEIGHT_MAX, Math.max(HEIGHT_MIN, value));
};

export const normalizeWeight = (value: number): number => {
  if (isNaN(value)) return 0;
  return Math.min(WEIGHT_MAX, Math.max(WEIGHT_MIN, value));
};