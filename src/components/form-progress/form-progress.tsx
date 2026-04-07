import styles from './form-progress.module.css';

type FormProgressProps = {
  currentStep: number;
  totalSteps: number;
};

export const FormProgress = ({
  currentStep,
  totalSteps,
}: FormProgressProps) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
      <div className={styles.wrapper}>
        <div className={styles.step}>Шаг {currentStep} из {totalSteps}</div>
        <div className={styles.track}>
          <div
              className={styles.fill}
              style={{width: `${progress}%`}}
          />
        </div>
      </div>
  );
};
