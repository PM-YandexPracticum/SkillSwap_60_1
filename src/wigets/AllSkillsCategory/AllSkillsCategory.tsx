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

const CATEGORY_COLORS: Record<string, string> = {
  'business-and-career': '#F3E8FF',
  'creativity-and-art': '#FCE7F3',
  'foreign-languages': '#FEF3C7',
  'education-and-development': '#E0F2FE',
  'home-and-coziness': '#FFEDD5',
  'health-and-lifestyle': '#DCFCE7',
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
            circleColor={CATEGORY_COLORS[category.id]}
            subcategories={category.subcategories.map((sub) => sub.name)}
          />
        ))}
      </div>
    </div>
  );
};