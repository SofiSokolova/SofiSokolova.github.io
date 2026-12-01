import { profile } from '../content';
import { ExternalLink } from './ExternalLink';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        © {profile.year} {profile.name}
      </p>
      <ExternalLink className={styles.link} href={profile.repo}>
        Source code
      </ExternalLink>
    </footer>
  );
}
