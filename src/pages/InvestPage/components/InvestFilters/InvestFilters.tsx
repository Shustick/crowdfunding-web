import { FilterDropdown } from '../../../../components/FilterDropdown/FilterDropdown';
import { FilterSelect } from '../../../../components/FilterDropdown/FilterSelect';

import type { Plot, PlotFilters } from '../../types';

interface InvestFiltersProps {
  plots: Plot[];
  filters: PlotFilters;
  onChange: (filters: PlotFilters) => void;
  onReset: () => void;
}

export const InvestFilters = ({ plots, filters, onChange, onReset }: InvestFiltersProps) => {
  const countries = [...new Set(plots.map((plot) => plot.country))].sort();

  const cities = [
    ...new Set(
      plots
        .filter((plot) => !filters.country || plot.country === filters.country)
        .map((plot) => plot.city),
    ),
  ].sort();

  const sizes = [...new Set(plots.map((plot) => plot.size))].sort((a, b) => a - b);

  const prices = [100, 150, 200, 250, 300];

  return (
    <FilterDropdown onReset={onReset}>
      <FilterSelect
        label="Country"
        placeholder="All countries"
        value={filters.country}
        options={countries.map((country) => ({
          value: country,
          label: country,
        }))}
        onChange={(country) =>
          onChange({
            ...filters,
            country,
            city: '',
          })
        }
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

      <FilterSelect
        label="Size"
        placeholder="All sizes"
        value={filters.size}
        options={sizes.map((size) => ({
          value: String(size),
          label: `${size} qm`,
        }))}
        onChange={(size) => onChange({ ...filters, size })}
      />

      <FilterSelect
        label="Max price"
        placeholder="Any price"
        value={filters.maxPrice}
        options={prices.map((price) => ({
          value: String(price),
          label: `Up to €${price}`,
        }))}
        onChange={(maxPrice) => onChange({ ...filters, maxPrice })}
      />
    </FilterDropdown>
  );
};
