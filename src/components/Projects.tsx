import { projects, type Project } from '../content';
import { CompareSlider } from './CompareSlider';
import { ExternalLink } from './ExternalLink';
import { Section } from './Section';
import styles from './Projects.module.css';

/** Two screens of the Vibeish web build, on the pattern's colours. */
function AppScreens() {
  return (
    <div className={styles.screens}>
      <span className={styles.screensSun} aria-hidden="true" />
      <span className={styles.screensQuarter} aria-hidden="true" />
      <img
        className={styles.screen}
        src="/images/vibeish-sign-in.jpg"
        alt="Vibeish sign-in screen: Friends with no benefits"
        width={780}
        height={1688}
        loading="lazy"
        decoding="async"
      />
      <img
        className={`${styles.screen} ${styles.screenRaised}`}
        src="/images/vibeish-hobbies.jpg"
        alt="Picking hobbies and skill levels during Vibeish onboarding"
        width={488}
        height={1055}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={styles.card} data-tone={project.tone} aria-labelledby={`${project.id}-title`}>
      {project.visual === 'compare' ? <CompareSlider /> : <AppScreens />}
      <p className={styles.badge}>{project.badge}</p>
      <h3 id={`${project.id}-title`} className={styles.title}>
        {project.title}
      </h3>
      <p className={styles.description}>{project.description}</p>
      <ul className={styles.points}>
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <ul className={styles.tags} aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className={styles.links}>
        {project.links.map((link) => (
          <ExternalLink key={link.href} href={link.href}>
            {link.label}
          </ExternalLink>
        ))}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
