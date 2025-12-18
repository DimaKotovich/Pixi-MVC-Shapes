import { ShapesStore } from '../model/ShapesStore';
import { WorldModel } from '../model/WorldModel';
import { Config } from '../core/Config';
import { ShapeView } from '../view/ShapeView';
import { GravityControllerConstans } from '../globals/constans';

export class GravityController {
  private store: ShapesStore;
  private world: WorldModel;
  private views: Map<string, ShapeView>;

  constructor(store: ShapesStore, world: WorldModel, views: Map<string, ShapeView>) {
    this.store = store;
    this.world = world;
    this.views = views;
  }

  update(delta: number) {
    const dt = delta / GravityControllerConstans.FPS_VALUE;

    this.store.shapes.forEach(shape => {
      const view = this.views.get(shape.id);
      if (shape.y >= Config.HEIGHT + GravityControllerConstans.Y_DISPLACEMENT) view?.remove(); 
      if (!view) {
        return
      }

      shape.velocityY += this.world.gravity * dt;
      shape.y += shape.velocityY * dt;

      view?.update();
    });
  }
}
