import React from 'react';
import { useCalorieStore } from '../../store/useCalorieStore';

export const Result: React.FC = () => {
  const { result, showResult } = useCalorieStore();

  if (!showResult || !result) {
    return null;
  }

  return (
    <div className="counter-result counter-result_active wrapper">
      <h2 className="counter-result__title h2">Ваш результат</h2>
      <div className="counter-result__body">
        <p className="counter-result__text text">
          Суточная норма - <strong>{result.basal} ккал</strong>, необходимая организму для нормального функционирования.
        </p>
        <p className="counter-result__text text">
          Для поддержания веса нужно употреблять <strong>{result.maintenance} ккал</strong> в день.
        </p>
      </div>
    </div>
  );
};