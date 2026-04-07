import { useState, useEffect, useCallback } from 'react';
import type { ValidationErrors, UserParams } from '../store/types';
import { validateAge, validateHeight, validateWeight } from '../utils/validation';

interface UseFormValidationProps {
  age: number;
  height: number;
  weight: number;
}

interface UseFormValidationReturn {
  errors: ValidationErrors;
  isValid: boolean;
  validateField: (field: keyof UserParams, value: number) => string | undefined;
  validateAll: () => boolean;
  clearErrors: () => void;
}

export const useFormValidation = ({
  age,
  height,
  weight,
}: UseFormValidationProps): UseFormValidationReturn => {
  const [errors, setErrors] = useState<ValidationErrors>({});

  const validateField = useCallback((field: keyof UserParams, value: number): string | undefined => {
    switch (field) {
      case 'age':
        return validateAge(value);
      case 'height':
        return validateHeight(value);
      case 'weight':
        return validateWeight(value);
      default:
        return undefined;
    }
  }, []);

  const validateAll = useCallback((): boolean => {
    const ageError = validateAge(age);
    const heightError = validateHeight(height);
    const weightError = validateWeight(weight);

    const newErrors: ValidationErrors = {
      age: ageError,
      height: heightError,
      weight: weightError,
    };

    setErrors(newErrors);

    // Форма валидна, если нет ни одной ошибки
    return !ageError && !heightError && !weightError;
  }, [age, height, weight]);

  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  // Автоматическая валидация при изменении полей
  useEffect(() => {
    validateAll();
  }, [age, height, weight, validateAll]);

  const isValid = !errors.age && !errors.height && !errors.weight && age > 0 && height > 0 && weight > 0;

  return {
    errors,
    isValid,
    validateField,
    validateAll,
    clearErrors,
  };
};