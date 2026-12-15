import styles from './ImageForm.module.css';
import { PlaceForm } from '../PlaceForm';

type ImageFormProps = {
    image: string;
    title: string;
    text: string;
};

export const ImageForm = ({image, title, text}: ImageFormProps) => {
    return (
        <PlaceForm>
            <img className={styles.container__image} src={image} />
            <div className={styles.container__text}>
                <p className={styles.container__title}>{title}</p>
                <p className={styles.container__paragraph}>{text}</p>
            </div>
        </PlaceForm>
    )
}