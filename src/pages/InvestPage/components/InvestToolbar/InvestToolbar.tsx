import { ListIcon, MarkerIcon } from '../../../../assets/icons';
import { SortSelect } from '../../../../components/SortSelect/SortSelect';
import { InvestFilters } from '../InvestFilters/InvestFilters';

import { SORT_OPTIONS } from '../../constants';
import type { SortOption } from '../../constants';
import type { Plot, PlotFilters, ViewMode } from '../../types';

import styles from './InvestToolbar.module.scss';

interface InvestToolbarProps {
  plots: Plot[];
  filters: PlotFilters;
  sort: SortOption;
  viewMode: ViewMode;
  hasLocation: boolean;
  onSortChange: (sort: SortOption) => void;
  onFiltersChange: (filters: PlotFilters) => void;
  onResetFilters: () => void;
  onResetLocation: () => void;
  onToggleView: () => void;
}

export const InvestToolbar = ({
  plots,
  filters,
  sort,
  viewMode,
  hasLocation,
  onSortChange,
  onFiltersChange,
  onResetFilters,
  onResetLocation,
  onToggleView,
}: InvestToolbarProps) => {
  return (
    <div className={styles.toolbar}>
      {hasLocation && (
        <button type="button" className={styles.resetLocationButton} onClick={onResetLocation}>
          Show all plots
        </button>
      )}

      <SortSelect value={sort} options={SORT_OPTIONS} onChange={onSortChange} />

      <InvestFilters
        plots={plots}
        filters={filters}
        onChange={onFiltersChange}
        onReset={onResetFilters}
      />

      <button type="button" className={styles.mapButton} onClick={onToggleView}>
        {viewMode === 'list' ? <MarkerIcon /> : <ListIcon />}

        {viewMode === 'list' ? 'Map' : 'List'}
      </button>
    </div>
  );
};
