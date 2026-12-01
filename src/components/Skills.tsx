import { mainSkills, skillGroups } from '../content';
import { Section } from './Section';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className={styles.group}>
        <h3 className={styles.label}>{mainSkills.label}</h3>
        <ul className={styles.chips} data-variant="main">
          {mainSkills.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className={styles.grid}>
        {skillGroups.map((group) => (
          <div key={group.label} className={styles.group}>
            <h3 className={styles.label}>{group.label}</h3>
            <ul className={styles.chips}>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
