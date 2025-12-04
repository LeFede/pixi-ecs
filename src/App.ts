import * as PIXI from "pixi.js";
import { createWorld, type IWorld } from "bitecs";
import { GAME_WIDTH, GAME_HEIGHT } from "./config";
import { preloadAssets } from "./assets/assetLoader";

type System = (world: IWorld) => IWorld;

export class App {
  public pixiApp: PIXI.Application;
  public world: IWorld;
  public sprites: Map<number, PIXI.Graphics | PIXI.Sprite>;
  private systems: System[] = [];

  constructor() {
    this.pixiApp = new PIXI.Application();
    this.world = createWorld();
    this.sprites = new Map();
  }

  async init() {
    // Initialize PixiJS
    await this.pixiApp.init({
      width: GAME_WIDTH,
      height: GAME_HEIGHT,
      backgroundColor: 0xffffff,
      preference: "webgl",
      antialias: false,
    });

    // Set nearest neighbor for pixel art
    PIXI.TextureSource.defaultOptions.scaleMode = "nearest";

    // Set FPS
    this.pixiApp.ticker.maxFPS = 20;

    // Preload all assets
    await preloadAssets();

    // Add canvas to DOM
    document.getElementById("game-container")!.appendChild(this.pixiApp.canvas);

    // Setup resize
    this.setupResize();
  }

  addSystem(system: System) {
    this.systems.push(system);
  }

  start() {
    // Start game loop
    this.pixiApp.ticker.add(() => {
      for (const system of this.systems) {
        system(this.world);
      }
    });
  }

  private setupResize() {
    const resizeCanvas = () => {
      const canvas = this.pixiApp.canvas as HTMLCanvasElement;
      const windowAspect = window.innerWidth / window.innerHeight;
      const gameAspect = GAME_WIDTH / GAME_HEIGHT;

      if (windowAspect > gameAspect) {
        canvas.style.width = `${window.innerHeight * gameAspect}px`;
        canvas.style.height = `${window.innerHeight}px`;
      } else {
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerWidth / gameAspect}px`;
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
  }

  addFPSCounter() {
    const fpsText = new PIXI.Text({
      text: "FPS: 0",
      style: {
        fill: 0x000000,
        fontSize: 18,
      },
    });
    fpsText.x = 10;
    fpsText.y = 10;
    this.pixiApp.stage.addChild(fpsText);

    this.pixiApp.ticker.add(() => {
      fpsText.text = `FPS: ${Math.round(this.pixiApp.ticker.FPS)} | Entities: ${this.sprites.size}`;
    });
  }
}
