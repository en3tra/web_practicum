import type { ActivityLevel } from '../../store/types';
import { ACTIVITY_LABELS, ACTIVITY_DESCRIPTIONS } from '../../utils/constants';

interface ActivityRadioProps {
  selectedActivity: ActivityLevel;
  onChange: (activity: ActivityLevel) => void;
}

export const ActivityRadio: React.FC<ActivityRadioProps> = ({ selectedActivity, onChange }) => {
  const activities: ActivityLevel[] = ['min', 'low', 'mid', 'high', 'very-high'];

  return (
    <fieldset className="form__group">
      <legend className="form__legend h2">Физическая активность</legend>
      {activities.map((activity) => (
        <div key={activity} className="form__radio">
          <input
            type="radio"
            name="activity"
            id={activity}
            checked={selectedActivity === activity}
            onChange={() => onChange(activity)}
          />
          <label className="text" htmlFor={activity}>
            {ACTIVITY_LABELS[activity]}{' '}
            <span className="text-light">{ACTIVITY_DESCRIPTIONS[activity]}</span>
          </label>
        </div>
      ))}
    </fieldset>
  );
};