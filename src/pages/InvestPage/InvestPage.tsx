import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import { InvestCard } from './components/InvestCard/InvestCard';
import { InvestMap } from './components/InvestMap/InvestMap';
import { InvestToolbar } from './components/InvestToolbar/InvestToolbar';

import { useGetPlotsQuery } from './investApi';
import type { SortOption } from './constants';
import type { Plot, PlotFilters, ViewMode } from './types';

import styles from './InvestPage.module.scss';

const EMPTY_PLOTS: Plot[] = [];

const INITIAL_FILTERS: PlotFilters = {
  country: '',
  city: '',
  size: '',
  maxPrice: '',
};

export const InvestPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState<SortOption>('all');
  const [filters, setFilters] = useState<PlotFilters>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<ViewMode>('list');

  const { data: plots = EMPTY_PLOTS, isLoading, isError, refetch } = useGetPlotsQuery();

  const locationId = searchParams.get('locationId');

  const locationPlots = useMemo(() => {
    return locationId === null
      ? plots
      : plots.filter((plot) => String(plot.locationId) === locationId);
  }, [plots, locationId]);

  const filteredPlots = useMemo(() => {
    return locationPlots.filter(
      (plot) =>
        (!filters.country || plot.country === filters.country) &&
        (!filters.city || plot.city === filters.city) &&
        (!filters.size || plot.size === Number(filters.size)) &&
        (!filters.maxPrice || plot.price <= Number(filters.maxPrice)),
    );
  }, [locationPlots, filters]);

  const sortedPlots = useMemo(() => {
    switch (sort) {
      case 'name-asc':
        return [...filteredPlots].sort((a, b) => a.name.localeCompare(b.name));

      case 'name-desc':
        return [...filteredPlots].sort((a, b) => b.name.localeCompare(a.name));

      case 'price-asc':
        return [...filteredPlots].sort((a, b) => a.price - b.price);

      case 'price-desc':
        return [...filteredPlots].sort((a, b) => b.price - a.price);

      case 'size-asc':
        return [...filteredPlots].sort((a, b) => a.size - b.size);

      case 'size-desc':
        return [...filteredPlots].sort((a, b) => b.size - a.size);

      case 'popular':
        return [...filteredPlots].sort((a, b) => b.popularity - a.popularity);

      default:
        return filteredPlots;
    }
  }, [filteredPlots, sort]);

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleResetLocation = () => {
    setFilters(INITIAL_FILTERS);

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      params.delete('locationId');

      return params;
    });
  };

  const handleToggleView = () => {
    setViewMode((prev) => (prev === 'list' ? 'map' : 'list'));
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Invest</h1>

      <InvestToolbar
        plots={locationPlots}
        filters={filters}
        sort={sort}
        viewMode={viewMode}
        hasLocation={locationId !== null}
        onSortChange={setSort}
        onFiltersChange={setFilters}
        onResetFilters={handleResetFilters}
        onResetLocation={handleResetLocation}
        onToggleView={handleToggleView}
      />

      {isLoading && <p role="status">Loading...</p>}

      {isError && (
        <div role="alert">
          <p>Failed to load plots.</p>

          <button type="button" onClick={() => refetch()}>
            Try again
          </button>
        </div>
      )}

      {!isLoading &&
        !isError &&
        (sortedPlots.length === 0 ? (
          <p className={styles.empty}>No plots found.</p>
        ) : viewMode === 'map' ? (
          <InvestMap plots={filteredPlots} />
        ) : (
          <div className={styles.grid}>
            {sortedPlots.map((plot) => (
              <InvestCard key={plot.id} plot={plot} />
            ))}
          </div>
        ))}
    </div>
  );
};
