import { useState, type CSSProperties } from 'react';
import { ChevronsIcon } from './icons';
import styles from './CompareSlider.module.css';

/** The Blender render and the AI result on top of each other, with a divider to drag. */
export function CompareSlider() {
  const [split, setSplit] = useState(50);

  return (
    <figure className={styles.compare} style={{ '--split': `${split}%` } as CSSProperties}>
      <img
        className={styles.image}
        src="/images/terrace-blender.webp"
        alt="Blender render of a terrace with two chairs"
        width={1216}
        height={832}
        loading="lazy"
        decoding="async"
      />
      <img
        className={`${styles.image} ${styles.after}`}
        src="/images/terrace-ai.webp"
        alt="The same view made by SDXL with ControlNet, starting from the render"
        width={1216}
        height={832}
        loading="lazy"
        decoding="async"
      />
      <span className={styles.divider} aria-hidden="true">
        <span className={styles.handle}>
          <ChevronsIcon />
        </span>
      </span>
      <figcaption className={styles.captions}>
        <span>Blender</span>
        <span>SDXL + ControlNet</span>
      </figcaption>
      <input
        className={styles.range}
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(event) => setSplit(Number(event.target.value))}
        aria-label="Divider between the Blender render and the AI result"
      />
    </figure>
  );
}
