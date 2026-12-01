import { profile, sections } from '../content';
import { logoTiles } from '../patterns';
import { Pattern } from './Pattern';
import { ThemeToggle } from './ThemeToggle';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#top">
        <Pattern tiles={logoTiles} columns={2} className={styles.logo} />
        {profile.name}
      </a>
      <nav className={styles.nav} aria-label="Sections">
        {sections.map((section) => (
          <a key={section.id} href={`#${section.id}`}>
            {section.label}
          </a>
        ))}
      </nav>
      <ThemeToggle className={styles.toggle} />
    </header>
  );
}
