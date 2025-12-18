import { ShapeModel } from './ShapeModel';

export class ShapesStore {
  shapes: ShapeModel[] = [];

  add(shape: ShapeModel) {
    this.shapes.push(shape);
  }

  remove(id: string) {
    this.shapes = this.shapes.filter(s => s.id !== id);
  }

  get count(): number {
    return this.shapes.length;
  }

  get totalArea(): number {
    return this.shapes.reduce((sum, s) => sum + s.area, 0);
  }
}
