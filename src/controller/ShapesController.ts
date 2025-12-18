import * as PIXI from 'pixi.js';
import { Random } from '../globals/utils/Random';
import { ShapeFactory } from '../globals/utils/ShapeFactory';
import { ShapesStore } from '../model/ShapesStore';
import { WorldModel } from '../model/WorldModel';
import { PixiView } from '../view/PixiView';
import { ShapeView } from '../view/ShapeView';
import { ShapeEvents } from '../globals/events';
import { GravityControllerConstans, ShapeControllerConstans, UIControllerConstans } from '../globals/constans';

export class ShapesController {
  private spawnAccumulator: number = 0;
  private store: ShapesStore;
  private world: WorldModel;
  private view: PixiView;
  private views = new Map<string, ShapeView>();

  constructor(store: ShapesStore, world: WorldModel, view: PixiView) {
    this.store = store;
    this.world = world;
    this.view = view;
    this.view.rect.on(ShapeEvents.EVENT_POINTERDOWN, (e: PIXI.FederatedPointerEvent) => {
      if (e.button === 0) {
        const p = e.data.global;
        this.spawn(p.x, p.y);
      }  
    });
  }

  update(delta: number) {
    if (this.world.spawnRate <= UIControllerConstans.SPAWN_MIN_VALUE) return;

    const dt = delta / GravityControllerConstans.FPS_VALUE;
    this.spawnAccumulator += dt;

    const interval = ShapeControllerConstans.SHAPE_INTERVAL / this.world.spawnRate;

    while (this.spawnAccumulator >= interval) {
      this.spawn();
      this.spawnAccumulator -= interval;
    }
  }

  spawn(x?: number, y?: number) {
    const model = ShapeFactory.create(x, y);
    this.store.add(model);

    const shapeView = new ShapeView(model);

    shapeView.on(ShapeEvents.EVENT_REMOVE, (id: string) => {
      this.store.remove(id);
      this.views.delete(id);
      this.view.app.stage.removeChild(shapeView);
    });
    shapeView.on(ShapeEvents.EVENT_CHANGECOLOR, (id: string) =>
      this.changeColorByType(id)
    );

    this.views.set(model.id, shapeView);
    this.view.app.stage.addChild(shapeView);
  }

  private changeColorByType(sourceId: string): void {
    const source = this.store.shapes.find(s => s.id === sourceId);
    if (!source) return;

    const newColor = Random.color();

    for (const shape of this.store.shapes) {
      if (shape.type === source.type) {
        shape.color = newColor;

        const view = this.views.get(shape.id);
        view?.redraw();
      }
    }
  }

  remove(id: string) {
    this.store.remove(id);

    const view = this.views.get(id);
    if (view) {
      view.removeAllListeners();
      view.destroy();
      this.views.delete(id);
    }
  }

  getViews(): Map<string, ShapeView> {
    return this.views;
  }
}
