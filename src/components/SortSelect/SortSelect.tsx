import { ArrowIcon } from '../../assets/icons';

import styles from './SortSelect.module.scss';

interface SortSelectProps<T extends string> {
  label?: string;
  value: T;
  options: readonly {
    value: T;
    label: string;
  }[];
  onChange: (value: T) => void;
}

export const SortSelect = <T extends string>({
  label = 'Sort by',
  value,
  options,
  onChange,
}: SortSelectProps<T>) => {
  return (
    <label className={styles.sort}>
      {label}

      <span className={styles.sortControl}>
        <select
          className={styles.sortSelect}
          value={value}
          onChange={(event) => {
            const option = options.find((option) => option.value === event.target.value);

            if (option) {
              onChange(option.value);
            }
          }}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ArrowIcon />
      </span>
    </label>
  );
};
