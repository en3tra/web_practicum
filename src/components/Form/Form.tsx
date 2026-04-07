import { useCalorieStore } from '../../store/useCalorieStore';
import { GenderRadio } from './GenderRadio';
import { ParamInput } from './ParamInput';
import { ActivityRadio } from './ActivityRadio';
import { Button } from '../Button/Button';
import { AGE_MAX, AGE_MIN, HEIGHT_MIN, WEIGHT_MIN, HEIGHT_MAX, WEIGHT_MAX } from '../../utils/constants';
import { validateAge, validateHeight, validateWeight } from '../../utils/validation'; // ← добавить импорт

export const Form: React.FC = () => {
  const {
    gender,
    age,
    height,
    weight,
    activity,
    errors,
    setGender,
    setAge,
    setHeight,
    setWeight,
    setActivity,
    calculate,
    reset,
  } = useCalorieStore();

  // Функция валидации прямо в компоненте
  const validateAll = () => {
    const ageError = validateAge(age);
    const heightError = validateHeight(height);
    const weightError = validateWeight(weight);
    return !ageError && !heightError && !weightError;
  };

  // Проверка валидности - все поля должны быть > 0 и без ошибок
  const isFormValid = !errors.age && !errors.height && !errors.weight && age > 0 && height > 0 && weight > 0;

  // Нормализация значений при потере фокуса
  const handleAgeBlur = () => {
    if (age <= 0) {
      setAge(0);
    } else if (age > AGE_MAX) {
      setAge(AGE_MAX);
    }
  };

  const handleHeightBlur = () => {
    if (height < 0) {
      setHeight(0);
    } else if (height > HEIGHT_MAX) {
      setHeight(HEIGHT_MAX)
    }
  };

  const handleWeightBlur = () => {
    if (weight < 0) {
      setWeight(0);
    } else if (weight > WEIGHT_MAX) {
      setWeight(WEIGHT_MAX)
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Дополнительная проверка перед расчетом
    if (age > 0 && height > 0 && weight > 0 && validateAll()) {
      calculate();
    } else {
      alert('Пожалуйста, заполните все поля положительными числами');
    }
  };

  const handleReset = () => {
    reset();
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <GenderRadio selectedGender={gender} onChange={setGender} />

      <fieldset className="form__group form__row">
        <legend className="visually-hidden">Параметры человека</legend>

        <ParamInput
          id="age"
          label="Возраст"
          unit="лет"
          value={age}
          onChange={setAge}
          onBlur={handleAgeBlur}
          error={errors.age}
          min={AGE_MIN}
          max={AGE_MAX}
        />

        <ParamInput
          id="height"
          label="Рост"
          unit="см"
          value={height}
          onChange={setHeight}
          onBlur={handleHeightBlur}
          error={errors.height}
          min={HEIGHT_MIN}
        />

        <ParamInput
          id="weight"
          label="Вес"
          unit="кг"
          value={weight}
          onChange={setWeight}
          onBlur={handleWeightBlur}
          error={errors.weight}
          min={WEIGHT_MIN}
        />
      </fieldset>

      <ActivityRadio selectedActivity={activity} onChange={setActivity} />

      <div className="form__btns">
        <Button type="submit" variant="primary" disabled={!isFormValid}>
          Рассчитать
        </Button>
        <Button type="button" variant="transparent" onClick={handleReset}>
          Очистить поля
        </Button>
      </div>
    </form>
  );
};