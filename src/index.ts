import { addEntity, addComponent } from "bitecs";
import Position from "~/components/Position";
import Renderable from "~/components/Renderable";
import Velocity from "~/components/Velocity";
import movementSystem from "./systems/movementSystem";
import { GAME_HEIGHT, GAME_WIDTH } from "./config";
import createRenderSystem from "./systems/createRenderSystem";
import { createWhiteMage } from "./prefabs/whiteMage";
import { createDebugRenderSystem } from "./systems/debugRenderSystem";
import { App } from "./App";
import * as PIXI from "pixi.js";

// Initialize game
async function initGame() {
  // Create App
  const app = new App();
  await app.init();

  // Create entities with sprites (black circles)
  for (let i = 0; i < 1; i++) {
    const eid = addEntity(app.world);

    // Add ECS components
    addComponent(app.world, Position, eid);
    addComponent(app.world, Velocity, eid);
    addComponent(app.world, Renderable, eid);

    // Set component data
    Position.x[eid] = Math.random() * GAME_WIDTH;
    Position.y[eid] = Math.random() * GAME_HEIGHT;
    Velocity.x[eid] = (Math.random() - 0.5) * 3;
    Velocity.y[eid] = (Math.random() - 0.5) * 3;
    Renderable.spriteId[eid] = eid;

    // Create PixiJS sprite (black circle)
    const graphics = new PIXI.Graphics();
    graphics.circle(0, 0, 1).fill(0x000000);
    app.pixiApp.stage.addChild(graphics);
    app.sprites.set(eid, graphics);
  }

  // Create white mages using prefab
  createWhiteMage(app, GAME_WIDTH / 2, GAME_HEIGHT / 2, 1, 0.5);
  createWhiteMage(app, GAME_WIDTH / 2, GAME_HEIGHT / 2, 1, 0);

  // Add systems
  app.addSystem(movementSystem);
  app.addSystem(createRenderSystem(app.sprites));
  app.addSystem(createDebugRenderSystem(app.pixiApp));

  // Add FPS counter
  app.addFPSCounter();

  // Start game loop
  app.start();
}

// Start game when DOM is ready
initGame();
