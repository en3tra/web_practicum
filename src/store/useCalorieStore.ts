import { create } from 'zustand';

type Gender = 'male' | 'female';
type ActivityLevel = 'min' | 'low' | 'mid' | 'high' | 'very-high';

interface CalorieStore {
  gender: Gender;
  age: number;
  height: number;
  weight: number;
  activity: ActivityLevel;
  errors: {
    age?: string;
    height?: string;
    weight?: string;
  };
  result: { basal: number; maintenance: number } | null;
  showResult: boolean;
  
  setGender: (gender: Gender) => void;
  setAge: (age: number) => void;
  setHeight: (height: number) => void;
  setWeight: (weight: number) => void;
  setActivity: (activity: ActivityLevel) => void;
  calculate: () => void;
  reset: () => void;
}

export const useCalorieStore = create<CalorieStore>((set, get) => ({
  gender: 'male',
  age: 25,
  height: 170,
  weight: 70,
  activity: 'min',
  errors: {},
  result: null,
  showResult: false,
  
  setGender: (gender) => set({ gender }),
  setAge: (age) => set({ age }),
  setHeight: (height) => set({ height }),
  setWeight: (weight) => set({ weight }),
  setActivity: (activity) => set({ activity }),
  
  calculate: () => {
    const { gender, age, height, weight, activity } = get();
    
    // Простая формула для теста
    let bmr = 0;
    if (gender === 'male') {
      bmr = 66.5 + (13.75 * weight) + (5.003 * height) - (6.775 * age);
    } else {
      bmr = 655.1 + (9.563 * weight) + (1.85 * height) - (4.676 * age);
    }
    
    const coefficients = { min: 1.2, low: 1.375, mid: 1.55, high: 1.7, 'very-high': 1.9 };
    const maintenance = bmr * coefficients[activity];
    
    set({
      result: { basal: Math.round(bmr), maintenance: Math.round(maintenance) },
      showResult: true,
    });
  },
  
  reset: () => {
    set({
      gender: 'male',
      age: 0,
      height: 0,
      weight: 0,
      activity: 'min',
      errors: {},
      result: null,
      showResult: false,
    });
  },
}));