import { memo } from 'react';
import { PlanetCard } from './PlanetCard';
import type { PlanetWithFilms } from '@/types/planets';
import styles from '@/styles/PlanetListPage.module.scss';

interface PlanetGridProps {
  planets: PlanetWithFilms[];
}

export const PlanetGrid = memo(function PlanetGrid({ planets }: PlanetGridProps) {
  return (
    <section className={styles.planetListGrid} aria-label="Planets list">
      {planets.map((planet) => (
        <PlanetCard key={planet.url} planet={planet} />
      ))}
    </section>
  );
});
