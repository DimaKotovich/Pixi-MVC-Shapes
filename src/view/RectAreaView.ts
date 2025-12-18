import * as PIXI from 'pixi.js';
import { Config } from '../core/Config';

export class RectAreaView extends PIXI.Graphics {
  constructor() {
    super();
    this.lineStyle(2, 0xf8f9fa);
    this.drawRect(
      Config.RECT_PADDING,
      Config.RECT_PADDING,
      Config.WIDTH - Config.RECT_PADDING * 2,
      Config.HEIGHT - Config.RECT_PADDING * 2
    );
    this.endFill();
    this.interactive = true;
    this.hitArea = this.getLocalBounds();
    this.eventMode = "dynamic";
  }
}
