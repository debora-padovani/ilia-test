import { memo } from 'react';
import styles from '@/styles/PlanetDetailsPage.module.scss';

interface PlanetInfoItemProps {
  label: string;
  value: string | number;
  suffix?: string;
}

export const PlanetInfoItem = memo(function PlanetInfoItem({ 
  label, 
  value,
  suffix = ''
}: PlanetInfoItemProps) {
  return (
    <div className={styles.detail}>
      <h3>{label}:</h3>
      <p>{value}{suffix}</p>
    </div>
  );
});
