import type { Gender, ActivityLevel } from '../store/types';
import { ACTIVITY_COEFFICIENTS } from './constants';

export const calculateBMR = (
  gender: Gender,
  weight: number,
  height: number,
  age: number
): number => {
  if (gender === 'male') {
    return 66.5 + 13.75 * weight + 5.003 * height - 6.775 * age;
  } else {
    return 655.1 + 9.563 * weight + 1.85 * height - 4.676 * age;
  }
};

export const calculateMaintenance = (
  bmr: number,
  activity: ActivityLevel
): number => {
  return bmr * ACTIVITY_COEFFICIENTS[activity];
};

export const roundCalories = (value: number): number => {
  return Math.round(value);
};