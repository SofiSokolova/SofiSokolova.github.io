import { education, languages } from '../content';
import styles from './Background.module.css';

export function Background() {
  return (
    <section className={styles.background} aria-label="Education and languages">
      <div className={styles.card}>
        <h2 className={styles.title}>Education</h2>
        <p className={styles.strong}>{education.degree}</p>
        <p className={styles.muted}>
          {education.school} · {education.period}
        </p>
      </div>
      <div className={styles.card}>
        <h2 className={styles.title}>Languages</h2>
        <p>{languages}</p>
      </div>
    </section>
  );
}
