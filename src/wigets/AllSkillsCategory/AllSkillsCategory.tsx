import { SKILL_CATEGORIES } from '../../shared/lib/constants';
import styles from './AllSkillsCategory.module.css';

const CATEGORY_ICONS: Record<string, string> = {
  'business-and-career': '/images/svg/busines.svg',
  'creativity-and-art': '/images/svg/art.svg',
  'foreign-languages': '/images/svg/foreign.svg',
  'education-and-development': '/images/svg/education.svg',
  'home-and-coziness': '/images/svg/home.svg',
  'health-and-lifestyle': '/images/svg/health.svg',
};

export const AllSkillsCategory = () => {
  return (
    <div className={styles.window}>
      <div className={styles.grid}>
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.id} className={styles.category}>
            <div className={styles.header}>
              <img
                src={CATEGORY_ICONS[category.id]}
                alt=""
                aria-hidden="true"
                className={styles.icon}
              />
              <h3 className={styles.title}>{category.name}</h3>
            </div>

            <ul className={styles.list}>
              {category.subcategories.map((sub) => (
                <li key={sub.id} className={styles.item}>
                  <button type="button" className={styles.link}>
                    {sub.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};