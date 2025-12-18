export type ShapeType =
  | 'triangle'
  | 'square'
  | 'pentagon'
  | 'hexagon'
  | 'circle'
  | 'ellipse'
  | 'random';

export type ShapeDefinition<T extends string> = {
  type: T;
  sides: number[];
};

