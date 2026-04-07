import React from 'react';

interface ParamInputProps {
  id: string;
  label: string;
  unit: string;
  value: number;
  onChange: (value: number) => void;
  onBlur?: () => void;
  error?: string;
  min?: number;
  max?: number;
}

export const ParamInput: React.FC<ParamInputProps> = ({
  id,
  label,
  unit,
  value,
  onChange,
  onBlur,
  error,
  min = 0,
  max,
}) => {
  // Используем строку для отображения, чтобы можно было показывать пустое поле
  const displayValue = value === 0 ? '' : value;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Если поле пустое - передаем 0 (или можно передать пустую строку)
    if (inputValue === '') {
      onChange(0);
      return;
    }
    
    const newValue = parseInt(inputValue, 10);
    if (!isNaN(newValue)) {
      onChange(newValue);
    }
  };

  const handleBlur = () => {
    // При потере фокуса, если значение 0, показываем 0
    if (onBlur) onBlur();
  };

  return (
    <div className="form__group">
      <label className="form__label h2" htmlFor={id}>
        {label} <span className="text-light">{unit}</span>
      </label>
      <input
        className={`form__control ${error ? 'form__control_error' : ''}`}
        type="number"
        id={id}
        name={id}
        value={displayValue}
        onChange={handleChange}
        onBlur={handleBlur}
        min={min}
        max={max}
        placeholder="0"
      />
      {error && <span className="form__error">{error}</span>}
    </div>
  );
};