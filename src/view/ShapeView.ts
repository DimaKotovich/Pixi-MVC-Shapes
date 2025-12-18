import * as PIXI from 'pixi.js';
import { ShapeModel } from '../model/ShapeModel';
import { ShapeEvents } from '../globals/events';

export class ShapeView extends PIXI.Graphics {
  model: ShapeModel;
  private defaultRadius: number = 20;
  private defaultSides: number = 3;

  constructor(model: ShapeModel) {
    super();
    this.model = model;
    this.interactive = true;
    this.cursor = "pointer";
    this.draw();
    this.on(ShapeEvents.EVENT_POINTERDOWN, (e: PIXI.FederatedPointerEvent) => {
      if (e.button === 0) {
        this.remove();
      } else if (e.button === 2) {
        this.emit(ShapeEvents.EVENT_CHANGECOLOR, this.model.id);
      }
    });
  }

  private draw(): void {
    this.clear();
    this.beginFill(this.model.color);

    const r = this.model.radius ?? this.defaultRadius;

    switch (this.model.type) {
      case 'circle':
        this.drawCircle(0, 0, r);
        break;

      case 'ellipse':
        this.drawEllipse(0, 0, r * 1.2, r * 0.8);
        break;

      default:
        this.drawPolygon(this.createPolygonPoints());
        break;
    }

    this.endFill();
  }

  update() {
    this.x = this.model.x;
    this.y = this.model.y;
  }

  redraw(): void {
    this.draw();
  }

  private createPolygonPoints(): number[] {
    const points: number[] = [];
    const sides = this.model.sides ?? this.defaultSides;
    const r = this.model.radius ?? this.defaultRadius;

    for (let i = 0; i < sides; i++) {
      const angle = (i / sides) * Math.PI * 2 - Math.PI / 2;
      points.push(Math.cos(angle) * r, Math.sin(angle) * r);
    }

    return points;
  }

  remove() {
    this.emit(ShapeEvents.EVENT_REMOVE, this.model.id);
  }
}

