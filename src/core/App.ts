
import { PixiView } from '../view/PixiView';
import { ShapesStore } from '../model/ShapesStore';
import { WorldModel } from '../model/WorldModel';
import { ShapesController } from '../controller/ShapesController';
import { GravityController } from '../controller/GravityController';
import { UIController } from '../controller/UIController';

export class App {
  pixiView: PixiView;
  store: ShapesStore;
  world: WorldModel;

  shapesController: ShapesController;
  gravityController: GravityController;
  uiController: UIController;

  constructor() {
    this.store = new ShapesStore();
    this.world = new WorldModel();
    this.pixiView = new PixiView();

    this.shapesController = new ShapesController(
      this.store,
      this.world,
      this.pixiView
    );

    this.gravityController = new GravityController(
      this.store,
      this.world,
      this.shapesController.getViews()
    );

    this.uiController = new UIController(this.world, this.store);

    this.pixiView.app.ticker.add((delta: any) => {
      this.shapesController.update(delta);
      this.gravityController.update(delta);
      this.uiController.updateStats();
    });
  }
}

// new App();