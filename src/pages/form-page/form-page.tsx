import {useState} from 'react';
import {Button, Container, DateSelect, FormProgress, TimePicker} from "../../components";
import {COLOR_THEMES, dateOptions, PATHS_FOR_PAGES, timeOptions} from "../../const";
import styles from './form-page.module.css';
import {useNavigate} from "react-router-dom";
import {useAppDispatch} from "../../store/hooks.ts";
import {setFormData} from "../../store/formSlice.ts";

export const FormPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showTimeError, setShowTimeError] = useState(false);

  const errorDate = isSubmitted && !date ? 'Выберите дату' : '';
  const errorTime = showTimeError && !time ? 'Выберите время' : '';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
    if (!date) {
      setShowTimeError(false);
      return;
    }
    if (!time) {
      setShowTimeError(true);
      return;
    }
    const formData = {
      date,
      time,
    };
    dispatch(setFormData(formData));
    navigate(PATHS_FOR_PAGES.SUCCESS);
  };

  return (
        <Container>
            <FormProgress currentStep={2} totalSteps={2}/>
            <h2 className={styles.title}>Дата и время приёма</h2>
            <form className={styles.form} onSubmit={handleSubmit}>
              <DateSelect
                  label="Дата приёма"
                  placeholder="Выберите из списка"
                  options={dateOptions}
                  value={date}
                  onChange={setDate}
                  error={errorDate}
              />
              {date && <TimePicker
                  name="time"
                  label="Время приёма"
                  options={timeOptions}
                  value={time}
                  onChange={setTime}
                  error={errorTime}
              />}
              <div className={styles.buttons}>
                <Button title="Назад" type="button" onClick={() => {}} theme={COLOR_THEMES.WHITE} disabled />
                <Button title="Продолжить" type="submit" onClick={() => {}} theme={COLOR_THEMES.BLUE} />
              </div>
            </form>
        </Container>
  );
};
