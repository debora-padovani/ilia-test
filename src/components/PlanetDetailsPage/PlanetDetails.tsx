import { notFound } from 'next/navigation';
import Link from 'next/link';
import styles from '@/styles/PlanetDetailsPage.module.scss';
import { PlanetWithResidents } from '@/types/planets';
import { PlanetInfoItem } from './PlanetInfoItem';
import { ResidentsSection } from './ResidentsSection';

interface PlanetDetailsProps {
  planet: PlanetWithResidents;
}

export default function PlanetDetails({ planet }: PlanetDetailsProps) {
  if (!planet) {
    notFound();
  }

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.backButton} aria-label="Go back to planets list">
        ← Voltar
      </Link>
      
      <div className={styles.card}>
        <div className={styles.content}>
          <h1 className={styles.title}>{planet.name}</h1>
          
          <div className={styles.details}>
            <PlanetInfoItem label="Rotation period" value={planet.rotation_period} suffix="h" />
            <PlanetInfoItem label="Orbital period" value={planet.orbital_period} suffix=" days" />
            <PlanetInfoItem label="Diameter" value={planet.diameter} suffix=" km" />
            <PlanetInfoItem label="Climate" value={planet.climate} />
            <PlanetInfoItem label="Gravity" value={planet.gravity} suffix=" G" />
            <PlanetInfoItem label="Terrain" value={planet.terrain} />
            <PlanetInfoItem label="Population" value={planet.population} />
          </div>

          <ResidentsSection residents={planet.residents} />
        </div>
      </div>
    </div>
  );
}