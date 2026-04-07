import {Container} from "../../components";
import styles from './success-page.module.css';

export const SuccessPage = () => {
  return (
      <div className={styles.wrapper}>
        <Container success>
          <div className={styles.success}></div>
          <h2 className={styles.title}>Заявка отправлена</h2>
          <p className={styles.text}>Мы обработаем заявку в течение 24 часов. Информацию о ней<br/>
            вы сможете найти в <a className={styles.link} href="#">личном кабинете</a>.
          </p>
        </Container>
        <Container>
          <h3 className={styles.subtitle}>Информация о заявке</h3>
          <div className={styles.textBlock}>
            <div>
              <h4 className={`${styles.text} ${styles.textGray}`}>Номер заявки</h4>
              <p className={styles.text}>7777-00120-6703-235/19</p>
            </div>
            <div className={styles.separator}></div>
            <p className={styles.text}>На электронную почту, указанную в заявке, придёт подтверждение с указанием
              времени приёма,
              а перед приёмом — инструкция по подключению. Если у вас возникнут вопросы,
              задайте их по телефону: <a className={styles.link} href="#">+7 123 456-78-90</a>.</p>
          </div>
        </Container>
      </div>
  );
};
