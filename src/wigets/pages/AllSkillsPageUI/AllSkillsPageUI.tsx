import { HeaderFooter } from '@/wigets/HeaderFooter'
import { AllSkillsCategory } from '@/wigets/AllSkillsCategory'
import styles from './AllSkillsPageUI.module.css';

export const AllSkillsPageUI = () => {
  return (
    <HeaderFooter mainClassName={styles.main}>
      <AllSkillsCategory />
    </HeaderFooter>
  )
}



