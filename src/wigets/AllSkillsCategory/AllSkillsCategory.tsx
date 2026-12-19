import { SKILL_CATEGORIES } from '../../shared/lib/constants';
import { CategoryList } from '../../shared/ui/CategoryList/CategoryList';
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
          <CategoryList
            key={category.id}
            iconSrc={CATEGORY_ICONS[category.id]}
            title={category.name}
            subcategories={category.subcategories.map((sub) => sub.name)}
          />
        ))}
      </div>
    </div>
  );
};