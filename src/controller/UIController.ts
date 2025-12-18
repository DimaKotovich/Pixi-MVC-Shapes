import { WorldModel } from '../model/WorldModel';
import { ShapesStore } from '../model/ShapesStore';
import { UIControllerConstans } from '../globals/constans';

export class UIController {
  private world: WorldModel;
  private store: ShapesStore

  private spawnValueEl = document.getElementById(UIControllerConstans.SPAWN_VALUE_ID)! as HTMLInputElement;
  private spawnMinusBtn = document.getElementById(UIControllerConstans.SPAWN_BUTTON_MINUS_ID)! as HTMLInputElement;
  private spawnPlusBtn = document.getElementById(UIControllerConstans.SPAWN_BUTTON_PLUS_ID)! as HTMLInputElement;

  private gravityValueEl = document.getElementById(UIControllerConstans.GRAVITY_VALUE_ID)! as HTMLInputElement;
  private gravityMinusBtn = document.getElementById(UIControllerConstans.GRAVITY_BUTTON_MINUS_ID)! as HTMLInputElement;
  private gravityPlusBtn = document.getElementById(UIControllerConstans.GRAVITY_BUTTON_PLUS_ID)! as HTMLInputElement;

  constructor(world: WorldModel, store: ShapesStore) {
    this.world = world;
    this.store = store;

    this.updateSpawnText();
    this.updateGravityText();

    this.spawnPlusBtn.onclick = () => {
      this.world.spawnRate++;
      this.updateSpawnText();
    };

    this.spawnMinusBtn.onclick = () => {
      this.world.spawnRate = Math.max(UIControllerConstans.SPAWN_MIN_VALUE, this.world.spawnRate - UIControllerConstans.SPAWN_STEP);
      this.updateSpawnText();
    };

    this.gravityPlusBtn.onclick = () => {
      this.world.gravity+=UIControllerConstans.GRAVITY_STEP;
      this.updateGravityText();
    };

    this.gravityMinusBtn.onclick = () => {
      this.world.gravity = Math.max(0, this.world.gravity - UIControllerConstans.GRAVITY_STEP);
      this.updateGravityText();
    };
  }

  updateStats() {
    document.getElementById(UIControllerConstans.STORE_COUNT_ID)!.textContent =
      String(this.store.count);

    document.getElementById(UIControllerConstans.TOTAL_AREA_COUNT_ID)!.textContent =
      this.store.totalArea.toFixed(0);
  }

  private updateSpawnText() {
    this.spawnValueEl.textContent = `${this.world.spawnRate} / sec`;
  }

  private updateGravityText() {
    this.gravityValueEl.textContent = `${this.world.gravity}`;
  }
}

