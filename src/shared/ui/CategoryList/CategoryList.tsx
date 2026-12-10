import styles from './CategoryList.module.css'

interface CategoryListProps {
  iconSrc: string;
  title: string;
  circleColor: string;
  subcategories: string[];
}

export const CategoryList = ({ title, subcategories, iconSrc, circleColor }: CategoryListProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.iconCircle} style={{ backgroundColor: circleColor }}>
        <span
          className={styles.icon}
          style={{ maskImage: `url("${iconSrc}")`, WebkitMaskImage: `url("${iconSrc}")` }}
          aria-hidden="true"
        />
      </div>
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
  )
}
