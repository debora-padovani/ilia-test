import { memo } from 'react';
import { ResidentCard } from './ResidentCard';
import type { ResidentWithDetails } from '@/types/resident';
import styles from '@/styles/PlanetDetailsPage.module.scss';

interface ResidentsSectionProps {
  residents: ResidentWithDetails[];
}

export const ResidentsSection = memo(function ResidentsSection({ 
  residents 
}: ResidentsSectionProps) {
  if (residents.length === 0) return null;

  return (
    <div className={styles.residentsSection}>
      <h2>Residents</h2>
      <div className={styles.residentsList}>
        {residents.map((resident) => (
          <ResidentCard key={resident.url} resident={resident} />
        ))}
      </div>
    </div>
  );
});
