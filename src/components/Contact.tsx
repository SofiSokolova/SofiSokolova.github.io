import { profile } from '../content';
import { contactTiles } from '../patterns';
import { ExternalLink } from './ExternalLink';
import { Pattern } from './Pattern';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.band}>
        <div className={styles.text}>
          <h2 id="contact-title" className={styles.title}>
            Get in touch
          </h2>
          <a className={styles.email} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className={styles.actions}>
            <ExternalLink className={styles.primary} href={profile.linkedin}>
              LinkedIn
            </ExternalLink>
            <ExternalLink className={styles.secondary} href={profile.github}>
              GitHub
            </ExternalLink>
          </div>
          <p className={styles.place}>Based in {profile.location}</p>
        </div>
        <Pattern tiles={contactTiles} columns={3} className={styles.pattern} />
      </div>
    </section>
  );
}
