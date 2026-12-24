import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';

import { LocationsMap } from './components/LocationsMap/LocationsMap';
import { LocationsList } from './components/LocationsList/LocationsList';
import { LocationsFilters } from './components/LocationsFilters/LocationsFilters';
import { SearchIcon } from '../../assets/icons';
import { useGetLocationsQuery, useSearchLocationsQuery } from './locationsApi';
import type { LandLocation, LocationFilters } from './types';

import styles from './LocationsPage.module.scss';

const EMPTY_LOCATIONS: LandLocation[] = [];

export const LocationsPage = () => {
  const [search, setSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState<string | null>(null);

  const [filters, setFilters] = useState<LocationFilters>({
    country: '',
    city: '',
  });

  const locationsQuery = useGetLocationsQuery();

  const searchLocationsQuery = useSearchLocationsQuery(searchQuery ?? '', {
    skip: searchQuery === null,
  });

  const { currentData, isFetching, isError } =
    searchQuery === null ? locationsQuery : searchLocationsQuery;

  const locations = currentData?.locations ?? EMPTY_LOCATIONS;

  const filteredLocations = useMemo(() => {
    return locations.filter(
      (location) =>
        (!filters.country || location.country === filters.country) &&
        (!filters.city || location.city === filters.city),
    );
  }, [locations, filters]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSearchQuery(search.trim().toLowerCase());
  };

  const handleClearSearch = () => {
    setSearch('');
    setSearchQuery('');
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Locations</h1>

      <form className={styles.search} onSubmit={handleSearch}>
        <SearchIcon />

        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search by city, country, village places"
          aria-label="Search locations"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        {search && (
          <button
            type="button"
            className={styles.clearButton}
            aria-label="Clear search"
            onClick={handleClearSearch}
          />
        )}

        <button type="submit" className={styles.searchButton}>
          Search
        </button>
      </form>

      <div className={styles.content}>
        <div className={styles.list}>
          {isFetching ? (
            <p>Loading...</p>
          ) : isError ? (
            <p>Failed to load locations.</p>
          ) : (
            <LocationsList
              locations={filteredLocations}
              filterControl={
                <LocationsFilters locations={locations} filters={filters} onChange={setFilters} />
              }
            />
          )}
        </div>

        <LocationsMap locations={filteredLocations} />
      </div>
    </div>
  );
};
