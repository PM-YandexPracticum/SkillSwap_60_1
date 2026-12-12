import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../lib/constants';
import { Button } from '../Button';
import styles from './Error.module.css';

export interface ErrorProps {
  imageSrc: string;
  title: string;
  description: string;
}

export const Error = ({ imageSrc, title, description }: ErrorProps) => {
  const navigate = useNavigate();

  const handleReportError = () => {
    console.log('Сообщить об ошибке: кнопка-заглушка');
  };

  const handleGoHome = () => {
    navigate(ROUTES.HOME);
  };

  return (
    <div className={styles.container}>
      <img src={imageSrc} alt={title} className={styles.image} />

      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.actions}>
        <Button 
          variant="secondary" 
          onClick={handleReportError}
        >
          Сообщить об ошибке
        </Button>
        <Button 
          variant="primary" 
          onClick={handleGoHome}
        >
          На главную
        </Button>
      </div>
    </div>
  );
};