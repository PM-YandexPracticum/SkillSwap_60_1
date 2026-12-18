import { FiltersUI, initialFilters } from '@/wigets/FiltersUI';
import type { FilterParams } from '@/features/filter';
import { SKILL_CATEGORIES, CITIES } from '@/shared/lib/constants';

interface FilterProps {
  filters: FilterParams
  onChange: (filters: FilterParams) => void
}

const skillItems = SKILL_CATEGORIES.map((category) => ({
  id: category.id,
  name: category.name,
  children: category.subcategories,
}));

const cityItems = CITIES.map((city) => ({
  id: city,
  name: city,
}));

export const Filter = ({ filters, onChange }: FilterProps) => {
  return (
    <FiltersUI
      skillItems={skillItems.slice(0, 3)}
      allSkillItems={skillItems}
      cityItems={cityItems.slice(0, 5)}
      allCityItems={cityItems}
      mode={filters.mode}
      gender={filters.gender}
      skillIds={filters.skillIds}
      cityIds={filters.cityIds}
      onModeChange={(mode) => onChange({ ...filters, mode })}
      onGenderChange={(gender) => onChange({ ...filters, gender })}
      onSkillIdsChange={(skillIds) => onChange({ ...filters, skillIds })}
      onCityIdsChange={(cityIds) => onChange({ ...filters, cityIds })}
      onReset={() => onChange(initialFilters)}
    />
  )
};
