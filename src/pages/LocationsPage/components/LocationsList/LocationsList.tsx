import type { ReactNode } from 'react';
import { useState } from 'react';

import { LocationCard } from '../LocationCard/LocationCard';
import { SortSelect } from '../../../../components/SortSelect/SortSelect';
import type { LandLocation } from '../../types';

import styles from './LocationsList.module.scss';

const SORT_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'name-desc', label: 'Name: Z–A' },
  { value: 'popular', label: 'Most popular' },
] as const;

type SortOption = (typeof SORT_OPTIONS)[number]['value'];

interface LocationsListProps {
  locations: LandLocation[];
  filterControl: ReactNode;
}

export const LocationsList = ({ locations, filterControl }: LocationsListProps) => {
  const [sort, setSort] = useState<SortOption>('all');

  const getSortedLocations = () => {
    switch (sort) {
      case 'name-asc':
        return [...locations].sort((a, b) => a.name.localeCompare(b.name));

      case 'name-desc':
        return [...locations].sort((a, b) => b.name.localeCompare(a.name));

      case 'popular':
        return [...locations].sort((a, b) => b.popularity - a.popularity);

      default:
        return locations;
    }
  };

  const sortedLocations = getSortedLocations();

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <SortSelect value={sort} options={SORT_OPTIONS} onChange={setSort} />

        {filterControl}
      </div>

      <div className={styles.list}>
        {sortedLocations.length === 0 ? (
          <p className={styles.empty}>No locations found.</p>
        ) : (
          sortedLocations.map((location, index) => (
            <LocationCard key={location.id} location={location} priority={index === 0} />
          ))
        )}
      </div>
    </div>
  );
};
