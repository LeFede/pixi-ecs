import * as PIXI from "pixi.js";
import { defineQuery, type IWorld } from "bitecs";
import Position from "~/components/Position";
import Renderable from "~/components/Renderable";

let debugGraphics: PIXI.Graphics | null = null;

export function createDebugRenderSystem(app: PIXI.Application) {
  // Create persistent graphics object for debug rendering
  if (!debugGraphics) {
    debugGraphics = new PIXI.Graphics();
    app.stage.addChild(debugGraphics);
  }

  return (world: IWorld) => {
    const query = defineQuery([Position, Renderable]);
    const entities = query(world);

    // Clear previous debug draws
    debugGraphics!.clear();

    // Draw red dot at each entity's position
    for (const eid of entities) {
      debugGraphics!.circle(Position.x[eid], Position.y[eid], 1);
      debugGraphics!.fill(0xff0000); // Red color
    }

    return world;
  };
}
