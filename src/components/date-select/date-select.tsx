import { useEffect, useRef, useState } from 'react';
import styles from './date-select.module.css';

type DateOption = {
  value: string;
  label: string;
};

type DateSelectProps = {
  label: string;
  placeholder?: string;
  options: DateOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export const DateSelect = ({
  label,
  placeholder = 'Выберите из списка',
  options,
  value,
  onChange,
  error,
}: DateSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
          rootRef.current &&
          !rootRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
      <div className={styles.wrapper} ref={rootRef}>
        <label className={styles.label}>{label}</label>

        {error && <div className={styles.error}>
          <div className={styles.errorIcon}></div>{error}
        </div>}

        <button
            type="button"
            className={`${styles.select} ${error ? styles.selectError : ''}`}
            onClick={handleToggle}
        >
        <span className={selectedOption ? styles.value : styles.placeholder}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>

          <span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}></span>
        </button>

        {isOpen && (
            <ul className={styles.dropdown}>
              {options.map((option) => (
                  <li key={option.value}>
                    <button
                        type="button"
                        className={styles.option}
                        onClick={() => handleSelect(option.value)}
                    >
                      {option.label}
                    </button>
                  </li>
              ))}
            </ul>
        )}
      </div>
  );
};
