import * as PIXI from "pixi.js";
import { defineQuery, type IWorld } from "bitecs";
import Position from "~/components/Position";
import Renderable from "~/components/Renderable";

// Render System
const createRenderSystem = (sprites: Map<number, PIXI.Graphics>) => {
  return (world: IWorld) => {
    const query = defineQuery([Position, Renderable]);
    const entities = query(world);

    for (const eid of entities) {
      const sprite = sprites.get(Renderable.spriteId[eid]);
      if (sprite) {
        sprite.x = Position.x[eid];
        sprite.y = Position.y[eid];
      }
    }

    return world;
  };
};

export default createRenderSystem;
