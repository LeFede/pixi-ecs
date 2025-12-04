import * as PIXI from "pixi.js";
import whiteMageUrl from "./white-mage.png";

// Cache for loaded textures
export const textures = {
  whiteMage: null as PIXI.Texture | null,
};

// Preload all game assets
export async function preloadAssets() {
  // Load white mage spritesheet
  const whiteMageTexture = await PIXI.Assets.load(whiteMageUrl);

  // Create texture from spritesheet (first sprite facing front)
  textures.whiteMage = new PIXI.Texture({
    source: whiteMageTexture.source,
    frame: new PIXI.Rectangle(0, 0, 40, 40),
  });

  console.log("Assets preloaded");
}
