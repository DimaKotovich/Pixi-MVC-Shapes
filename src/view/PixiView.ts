import * as PIXI from 'pixi.js';
import { RectAreaView } from './RectAreaView';
import { Config } from '../core/Config';

export class PixiView {
  private canvasContainerId: string = "canvas-container";
  private canvasErrorLog: string = 'Container with id not found';
  app: PIXI.Application;
  rect: RectAreaView;

  constructor() {
    this.app = new PIXI.Application({
      width: Config.WIDTH,
      height: Config.HEIGHT,
      backgroundColor: Config.BACKGROUND_COLOR
    });

    const domContainer = document.getElementById(this.canvasContainerId) as HTMLInputElement;
    
    const canvas = this.app.view as HTMLCanvasElement;

    domContainer.innerHTML = '';
    domContainer.appendChild(canvas);

    canvas.addEventListener('contextmenu', (e: MouseEvent) => {
      e.preventDefault();
    });

    this.rect = new RectAreaView();
    this.app.stage.addChild(this.rect);
  }
}
