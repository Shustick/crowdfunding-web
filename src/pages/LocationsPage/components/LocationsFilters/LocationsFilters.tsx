import { FilterDropdown } from '../../../../components/FilterDropdown/FilterDropdown';
import { FilterSelect } from '../../../../components/FilterDropdown/FilterSelect';

import type { LandLocation, LocationFilters } from '../../types';

interface LocationsFiltersProps {
  locations: LandLocation[];
  filters: LocationFilters;
  onChange: (filters: LocationFilters) => void;
}

export const LocationsFilters = ({ locations, filters, onChange }: LocationsFiltersProps) => {
  const countries = [...new Set(locations.map((location) => location.country))].sort();

  const cities = [
    ...new Set(
      locations
        .filter((location) => !filters.country || location.country === filters.country)
        .map((location) => location.city),
    ),
  ].sort();

  return (
    <FilterDropdown onReset={() => onChange({ country: '', city: '' })}>
      <FilterSelect
        label="Country"
        placeholder="All countries"
        value={filters.country}
        options={countries.map((country) => ({
          value: country,
          label: country,
        }))}
        onChange={(country) => onChange({ country, city: '' })}
      />

      <FilterSelect
        label="City"
        placeholder="All cities"
        value={filters.city}
        options={cities.map((city) => ({
          value: city,
          label: city,
        }))}
        onChange={(city) => onChange({ ...filters, city })}
      />
    </FilterDropdown>
  );
};
