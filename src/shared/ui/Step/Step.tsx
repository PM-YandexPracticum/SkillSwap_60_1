import { useState } from 'react';
import styles from './Step.module.css';

export const Step = () => {
    const [step, setStep] = useState(1);

    return (
        <div className={styles.conteiner}>
            <p className={styles.registration_title}>Шаг {step} из 3</p>
            <div className={styles.registration_step}>
                <div
                    className={
                        step >= 1
                            ? styles.registration__line_green
                            : styles.registration__line_grey
                    }
                />
                <div
                    className={
                        step >= 2
                            ? styles.registration__line_green
                            : styles.registration__line_grey
                    }
                />
                <div
                    className={
                        step >= 3
                            ? styles.registration__line_green
                            : styles.registration__line_grey
                    }
                />
            </div>
        </div>
    );
};
