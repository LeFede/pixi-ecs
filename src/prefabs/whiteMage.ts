import * as PIXI from "pixi.js";
import { addEntity, addComponent } from "bitecs";
import Position from "~/components/Position";
import Velocity from "~/components/Velocity";
import Renderable from "~/components/Renderable";
import { textures } from "~/assets/assetLoader";
import type { App } from "~/App";

export function createWhiteMage(
  app: App,
  x: number,
  y: number,
  velocityX: number = 0,
  velocityY: number = 0
) {
  // Create sprite from preloaded texture
  const mage = new PIXI.Sprite(textures.whiteMage!);
  mage.anchor.set(0.5, 0.5);
  app.pixiApp.stage.addChild(mage);

  // Create ECS entity
  const eid = addEntity(app.world);
  addComponent(app.world, Position, eid);
  addComponent(app.world, Velocity, eid);
  addComponent(app.world, Renderable, eid);

  // Set component data
  Position.x[eid] = x;
  Position.y[eid] = y;
  Velocity.x[eid] = velocityX;
  Velocity.y[eid] = velocityY;
  Renderable.spriteId[eid] = eid;

  // Add to sprites map
  app.sprites.set(eid, mage as any);

  return eid;
}
