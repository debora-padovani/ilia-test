import styles from '@/styles/LayoutComponents.module.scss';
import Link from 'next/link';

export function PageHeader() {
  return (
    <header className={styles.pageHeader} role="banner">
      <Link href="/" aria-label="Go to home page">
        <h1>Ília test - Star Wars planets</h1>
      </Link>
    </header>
  );
}