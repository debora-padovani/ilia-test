import { memo } from "react";
import Link from "next/link";
import styles from "@/styles/PlanetListPage.module.scss";
import type { PlanetWithFilms } from "@/types/planets";
import { extractIdFromUrl, formatValueOrFallback } from "@/utils/helpers";

interface PlanetCardProps {
  planet: PlanetWithFilms;
}


export const PlanetCard = memo(function PlanetCard({ planet }: PlanetCardProps) {
  const planetId = extractIdFromUrl(planet.url, 'planets');
  
  if (!planetId) return null;

  const terrain = formatValueOrFallback(planet.terrain);
  const diameter = formatValueOrFallback(planet.diameter, 'km');
  const climate = formatValueOrFallback(planet.climate);
  const filmTitles = planet.films.length > 0 
    ? planet.films.map(f => f.title).join(', ')
    : 'Not available';

  return (
    <Link 
      href={`/planets/${planetId}`} 
      className={styles.planetCard}
      aria-label={`View details for ${planet.name}`}
    >
      <article>
        <h2 className={styles.planetCard__title}>{planet.name}</h2>
        
        <dl className={styles.planetCard__content}>
          <div className={styles.planetCard__detail}>
            <dt className={styles.planetCard__detailLabel}>Terrain:</dt>
            <dd>{terrain}</dd>
          </div>
          
          <div className={styles.planetCard__detail}>
            <dt className={styles.planetCard__detailLabel}>Diameter:</dt>
            <dd>{diameter}</dd>
          </div>
          
          <div className={styles.planetCard__detail}>
            <dt className={styles.planetCard__detailLabel}>Climate:</dt>
            <dd>{climate}</dd>
          </div>
          
          <div className={styles.planetCard__detail}>
            <dt className={styles.planetCard__detailLabel}>Films:</dt>
            <dd>{filmTitles}</dd>
          </div>
        </dl>
      </article>
    </Link>
  );
});
