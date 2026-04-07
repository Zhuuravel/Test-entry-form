import styles from './button.module.css';
import { COLOR_THEMES } from '../../const';
import React from 'react';

interface ButtonProps {
	title: string;
	theme: 'White' | 'Blue';
	type?: 'submit' | 'button';
	onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>;
	disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
	title,
	theme,
	type,
	onClick,
	disabled,
}) => (
	<button
		className={`${styles.button}
          ${disabled && styles.buttonDisabled}
          ${theme === COLOR_THEMES.BLUE ? styles.buttonBlue : styles.buttonWhite}`}
		type={type}
		onClick={onClick}
		disabled={disabled}
	>
		{title}
	</button>
);
