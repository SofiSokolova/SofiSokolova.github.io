// Geometric tiles: each tile is a background colour with one shape on it.

export type TileColor = 'teal' | 'coral' | 'sun' | 'mint' | 'neutral' | 'paper';

export type TileShape =
  | 'quarter-tl'
  | 'quarter-tr'
  | 'quarter-bl'
  | 'quarter-br'
  | 'half-top'
  | 'half-bottom'
  | 'half-left'
  | 'half-right'
  | 'circle'
  | 'ring'
  | 'diagonal';

export interface Tile {
  bg: TileColor;
  shape: TileShape;
  color: TileColor;
}

const tile = (bg: TileColor, shape: TileShape, color: TileColor): Tile => ({ bg, shape, color });

/** 4 × 4, row by row. Narrow screens show only the first row. */
export const heroTiles: Tile[] = [
  tile('sun', 'quarter-tl', 'teal'),
  tile('neutral', 'circle', 'coral'),
  tile('teal', 'half-bottom', 'mint'),
  tile('coral', 'quarter-tr', 'sun'),

  tile('mint', 'half-right', 'teal'),
  tile('teal', 'quarter-br', 'coral'),
  tile('sun', 'diagonal', 'coral'),
  tile('neutral', 'ring', 'teal'),

  tile('coral', 'circle', 'sun'),
  tile('neutral', 'quarter-bl', 'mint'),
  tile('mint', 'quarter-tl', 'teal'),
  tile('teal', 'half-top', 'sun'),

  tile('teal', 'half-left', 'mint'),
  tile('sun', 'quarter-br', 'teal'),
  tile('coral', 'half-bottom', 'neutral'),
  tile('mint', 'circle', 'coral'),
];

/** 3 × 3 in the contact band. Narrow screens show only the first row. */
export const contactTiles: Tile[] = [
  tile('mint', 'quarter-tr', 'sun'),
  tile('coral', 'circle', 'paper'),
  tile('sun', 'half-bottom', 'coral'),

  tile('sun', 'quarter-br', 'paper'),
  tile('mint', 'half-right', 'coral'),
  tile('paper', 'quarter-tl', 'mint'),

  tile('coral', 'half-top', 'sun'),
  tile('paper', 'circle', 'mint'),
  tile('mint', 'quarter-bl', 'coral'),
];

/** 2 × 2 mark next to the name, same as the favicon. */
export const logoTiles: Tile[] = [
  tile('sun', 'quarter-tl', 'teal'),
  tile('mint', 'circle', 'coral'),
  tile('coral', 'half-bottom', 'sun'),
  tile('teal', 'quarter-br', 'mint'),
];
