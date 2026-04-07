import type { Gender } from '../../store/types';

interface GenderRadioProps {
  selectedGender: Gender;
  onChange: (gender: Gender) => void;
}

export const GenderRadio: React.FC<GenderRadioProps> = ({ selectedGender, onChange }) => {
  return (
    <fieldset className="form__group">
      <legend className="form__legend h2">Пол</legend>
      <div className="form__btn-radios">
        <div className="form__btn-radio">
          <input
            type="radio"
            id="male"
            name="gender"
            value="male"
            checked={selectedGender === 'male'}
            onChange={() => onChange('male')}
          />
          <label htmlFor="male">Мужской</label>
        </div>
        <div className="form__btn-radio">
          <input
            type="radio"
            id="female"
            name="gender"
            value="female"
            checked={selectedGender === 'female'}
            onChange={() => onChange('female')}
          />
          <label htmlFor="female">Женский</label>
        </div>
      </div>
    </fieldset>
  );
};