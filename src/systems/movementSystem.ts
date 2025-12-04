import { defineQuery, defineSystem, type IWorld } from "bitecs";
import Position from "~/components/Position";
import Velocity from "~/components/Velocity";
import { GAME_HEIGHT, GAME_WIDTH } from "~/config";

// Game dimensions (internal resolution)

const movementSystem = (world: IWorld) => {
  const query = defineQuery([Position, Velocity]);
  const entities = query(world);

  for (const eid of entities) {
    Position.x[eid] += Velocity.x[eid];
    Position.y[eid] += Velocity.y[eid];

    // Bounce off edges (using game dimensions)
    if (Position.x[eid] < 0 || Position.x[eid] > GAME_WIDTH) {
      Velocity.x[eid] *= -1;
    }
    if (Position.y[eid] < 0 || Position.y[eid] > GAME_HEIGHT) {
      Velocity.y[eid] *= -1;
    }
  }

  return world;
};

export default movementSystem;
