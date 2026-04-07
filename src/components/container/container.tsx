import styles from './container.module.css';
import type {ReactNode} from "react";

type ContainerProps = {
  children: ReactNode;
  success?: boolean
};

export const Container = ({children, success}: ContainerProps) => {
  return (
      <div className={`${styles.container} ${success && styles.containerSuccess}`}>
        {children}
      </div>
  );
};
