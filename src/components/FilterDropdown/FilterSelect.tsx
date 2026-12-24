interface FilterSelectProps {
  label: string;
  value: string;
  placeholder: string;
  options: readonly {
    value: string;
    label: string;
  }[];
  onChange: (value: string) => void;
}

import styles from './FilterDropdown.module.scss';

export const FilterSelect = ({
  label,
  value,
  placeholder,
  options,
  onChange,
}: FilterSelectProps) => {
  return (
    <label className={styles.field}>
      <span>{label}</span>

      <select
        className={styles.select}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};
