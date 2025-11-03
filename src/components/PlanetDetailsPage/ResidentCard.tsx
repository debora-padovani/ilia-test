import { memo } from 'react';
import type { ResidentWithDetails } from '@/types/resident';
import styles from '@/styles/PlanetDetailsPage.module.scss';

interface ResidentCardProps {
  resident: ResidentWithDetails;
}

export const ResidentCard = memo(function ResidentCard({ resident }: ResidentCardProps) {
  const hasSpecies = resident.species.length > 0;
  const hasVehicles = resident.vehicles.length > 0;

  return (
    <div className={styles.residentCard}>
      <h3>{resident.name}</h3>
      <div className={styles.residentDetails}>
        <p><strong>Hair color:</strong> {resident.hair_color}</p>
        <p><strong>Eye color:</strong> {resident.eye_color}</p>
        <p><strong>Gender:</strong> {resident.gender}</p>
        
        {hasSpecies && (
          <div className={styles.residentSubsection}>
            <strong>Species:</strong>
            <ul>
              {resident.species.map((species) => (
                <li key={species.url}>{species.name}</li>
              ))}
            </ul>
          </div>
        )}
        
        {hasVehicles && (
          <div className={styles.residentSubsection}>
            <strong>Vehicles:</strong>
            <ul>
              {resident.vehicles.map((vehicle) => (
                <li key={vehicle.url}>
                  {vehicle.name} ({vehicle.model})
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
});
