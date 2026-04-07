export type Gender = 'male' | 'female';

export type ActivityLevel = 'min' | 'low' | 'mid' | 'high' | 'very-high';

export interface UserParams {
  gender: Gender;
  age: number;
  height: number;
  weight: number;
  activity: ActivityLevel;
}

export interface ValidationErrors {
  age?: string;
  height?: string;
  weight?: string;
}

export interface CalorieResult {
  basal: number;      
  maintenance: number; 
}