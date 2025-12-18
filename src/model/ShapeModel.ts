import { ShapeType } from "../globals/types";


export class ShapeModel {
  id: string;
  type!: ShapeType;
  color!: number;

  x!: number;
  y!: number;
  velocityY = 0;

  area!: number;

  sides?: number;
  radius?: number;

  constructor(init: Partial<ShapeModel>) {
    Object.assign(this, init);
    this.id = crypto.randomUUID();
  }
}
