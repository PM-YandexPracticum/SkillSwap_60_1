import { ReactNode } from 'react';
import styles from './Tag.module.css';

export interface TagProps {
  children: ReactNode;
  bgColor?: string;
  textColor?: string;
  className?: string;
}

export const Tag = ({ 
  children, 
  bgColor = '#f0f0f0', // цвет по умолчанию
  textColor = '#333333', // цвет по умолчанию
  className = '' 
}: TagProps) => {
  return (
    <div 
      className={`${styles.tag} ${className}`}
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      {children}
    </div>
  );
};