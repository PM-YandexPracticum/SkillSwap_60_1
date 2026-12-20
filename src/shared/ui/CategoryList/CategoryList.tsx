import styles from './CategoryList.module.css';

interface CategoryListProps {
  iconSrc: string;
  title: string;
  subcategories: string[];
}

export const CategoryList = ({
  title,
  subcategories,
  iconSrc,
}: CategoryListProps) => {
  return (
    <div className={styles.container}>
      <img
        src={iconSrc}
        alt=""
        aria-hidden="true"
        className={styles.icon}
      />
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <ul className={styles.list}>
          {subcategories.map((item) => (
            <li key={item} className={styles.item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};