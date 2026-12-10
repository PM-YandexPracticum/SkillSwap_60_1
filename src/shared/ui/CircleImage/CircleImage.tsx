import styles from './CircleImage.module.css'

interface CircleImageProps {
  src: string;
  alt: string;
  size?: number;
}
export const CircleImage = ({src, alt, size=48}:CircleImageProps) => {
  return <div
    className={styles.wrapper}
    style={{ width: `${size}px`, height: `${size}px` }}>
    <img src={src} alt={alt} className={styles.image}/>
  </div>
}


