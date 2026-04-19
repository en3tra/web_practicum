import { useCalorieStore } from '../../store/useCalorieStore';
import { useFormValidation } from '../../hooks/useFormValidation';
import { GenderRadio } from './GenderRadio';
import { ParamInput } from './ParamInput';
import { ActivityRadio } from './ActivityRadio';
import { Button } from '../Button/Button';
import { AGE_MAX, AGE_MIN, HEIGHT_MIN, WEIGHT_MIN, HEIGHT_MAX, WEIGHT_MAX } from '../../utils/constants';
import { normalizeAge, normalizeHeight, normalizeWeight } from '../../utils/validation';

export const Form: React.FC = () => {
  const {
    gender,
    age,
    height,
    weight,
    activity,
    setGender,
    setAge,
    setHeight,
    setWeight,
    setActivity,
    calculate,
    reset,
  } = useCalorieStore();

  const { errors, isValid } = useFormValidation({ age, height, weight });

  const handleAgeBlur = () => {
    const normalized = normalizeAge(age);
    if (normalized !== age) setAge(normalized);
  };

  const handleHeightBlur = () => {
    const normalized = normalizeHeight(height);
    if (normalized !== height) setHeight(normalized);
  };

  const handleWeightBlur = () => {
    const normalized = normalizeWeight(weight);
    if (normalized !== weight) setWeight(normalized);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      calculate();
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
          max={HEIGHT_MAX}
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
          max={WEIGHT_MAX}
        />
      </fieldset>

      <ActivityRadio selectedActivity={activity} onChange={setActivity} />

      <div className="form__btns">
        <Button type="submit" variant="primary" disabled={!isValid}>
          Рассчитать
        </Button>
        <Button type="button" variant="transparent" onClick={handleReset}>
          Очистить поля
        </Button>
      </div>
    </form>
  );
};