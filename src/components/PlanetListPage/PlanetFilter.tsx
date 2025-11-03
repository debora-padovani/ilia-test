'use client';

import { useState, useEffect } from 'react';
import styles from '@/styles/PlanetListPage.module.scss';
import { useDebounce } from '@/hooks/useDebounce';
import { FILTER } from '@/utils/constants';

interface PlanetFilterProps {
  onFilterChange: (searchTerm: string) => void;
}


export function PlanetFilter({ onFilterChange }: PlanetFilterProps) {
  const [inputValue, setInputValue] = useState('');
  const debouncedValue = useDebounce(inputValue, FILTER.DEBOUNCE_MS);

  useEffect(() => {
    onFilterChange(debouncedValue);
  }, [debouncedValue, onFilterChange]);

  return (
    <div className={styles.filter__container} role="search">
      <label htmlFor="planet-search" className="visually-hidden">
        Search planets by name
      </label>
      <input
        id="planet-search"
        type="search"
        name="search"
        placeholder="Search planets..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className={styles.filter__input}
        aria-label="Search planets by name"
        autoComplete="off"
      />
    </div>
  );
}