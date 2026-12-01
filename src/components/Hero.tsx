import { profile } from '../content';
import { heroTiles } from '../patterns';
import { ExternalLink } from './ExternalLink';
import { MailIcon, PinIcon } from './icons';
import { Pattern } from './Pattern';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="intro-title">
      <div className={styles.text}>
        <p className={styles.status}>
          <span className={styles.pill}>
            <span className={styles.dot} aria-hidden="true" />
            {profile.status}
          </span>
          <span className={styles.statusDetail}>{profile.statusDetail}</span>
        </p>
        <h1 id="intro-title" className={styles.title}>
          {profile.firstName} <br />
          {profile.lastName}
        </h1>
        <p className={styles.summary}>{profile.summary}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`mailto:${profile.email}`}>
            <MailIcon />
            Email me
          </a>
          <ExternalLink className={styles.secondary} href={profile.github}>
            GitHub
          </ExternalLink>
          <ExternalLink className={styles.secondary} href={profile.linkedin}>
            LinkedIn
          </ExternalLink>
        </div>
        <p className={styles.location}>
          <PinIcon />
          {profile.location}
        </p>
      </div>
      <Pattern tiles={heroTiles} columns={4} className={styles.pattern} animated />
    </section>
  );
}
