import styles from './time-picker.module.css';

type TimeOption = {
  value: string;
  label: string;
};

type TimePickerProps = {
  name: string;
  label: string;
  options?: TimeOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export const TimePicker = ({
  name,
  label,
  options,
  value,
  onChange,
  error
}: TimePickerProps) => {
  return (
      <div>
        <p className={styles.label}>{label}</p>

        {error && <div className={styles.error}>
          <div className={styles.errorIcon}></div>{error}
        </div>}

        <div className={styles.list}>
          {options?.map((option) => (
              <label
                  key={option.value}
                  className={styles.item}
              >
                <input
                    className={styles.input}
                    type="radio"
                    name={name}
                    value={option.value}
                    checked={value === option.value}
                    onChange={() => onChange(option.value)}
                />
                <span className={styles.customRadio}></span>
                <span className={styles.text}>{option.label}</span>
              </label>
          ))}
        </div>
      </div>
  );
};
