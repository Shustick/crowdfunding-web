import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { FilterIcon } from '../../assets/icons';

import styles from './FilterDropdown.module.scss';

interface FilterDropdownProps {
  children: ReactNode;
  onReset: () => void;
}

export const FilterDropdown = ({ children, onReset }: FilterDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownId = useId();

  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={styles.filters}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.filterButton}
        aria-expanded={isOpen}
        aria-controls={isOpen ? dropdownId : undefined}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>Filter</span>
        <FilterIcon />
      </button>

      {isOpen && (
        <div id={dropdownId} className={styles.dropdown}>
          {children}

          <button type="button" className={styles.resetButton} onClick={onReset}>
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
};
