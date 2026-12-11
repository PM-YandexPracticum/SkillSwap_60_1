import styles from './Step.module.css';

type StepProps = {
    step: number;
};

export const Step = ({step}:StepProps) => {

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
