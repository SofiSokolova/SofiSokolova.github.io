import { experience } from '../content';
import { Section } from './Section';
import styles from './Experience.module.css';

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className={styles.timeline}>
        {experience.map((job) => (
          <li key={job.period} className={styles.item}>
            <span className={styles.marker} data-tone={job.marker} aria-hidden="true" />
            <p className={styles.meta}>{[job.period, job.place].filter(Boolean).join(' · ')}</p>
            <h3 className={styles.title}>
              {job.title}
              {job.company && (
                <>
                  , <span className={styles.company}>{job.company}</span>
                </>
              )}
            </h3>
            {job.text && <p className={styles.text}>{job.text}</p>}
            {job.projects && (
              <ul className={styles.projects}>
                {job.projects.map((project) => (
                  <li key={project.name} className={styles.project} data-tone={project.tone}>
                    <h4 className={styles.projectName}>{project.name}</h4>
                    <p className={styles.stack}>{project.stack}</p>
                    <p className={styles.projectText}>{project.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
