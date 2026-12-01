import type { CSSProperties } from 'react';
import type { Tile } from '../patterns';
import styles from './Pattern.module.css';

interface PatternProps {
  tiles: Tile[];
  columns: number;
  className?: string;
  /** Shapes pop in one after another when the page loads. */
  animated?: boolean;
}

export function Pattern({ tiles, columns, className, animated = false }: PatternProps) {
  const classes = [styles.pattern, animated && styles.animated, className].filter(Boolean).join(' ');

  return (
    <div className={classes} style={{ '--columns': columns } as CSSProperties} aria-hidden="true">
      {tiles.map((tile, index) => (
        <span key={index} className={styles.tile} data-color={tile.bg}>
          <span
            className={styles.shape}
            data-shape={tile.shape}
            data-color={tile.color}
            style={{ '--index': index } as CSSProperties}
          />
        </span>
      ))}
    </div>
  );
}
