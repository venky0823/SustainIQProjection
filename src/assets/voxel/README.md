# Voxel Presentation Assets

All files in `src/assets/voxel/` are self-contained, code-generated inline SVGs created as swap-ready placeholder artwork:

- `HeroVoxelScene.tsx` — Layered isometric voxel landscape backdrop (sky, sun/rays, clouds, far/mid hills, voxel trees, rotating turbines, animated waterfall, idle explorer, pollen particles, vignette).
- `VoxelSprites.tsx` — Custom 16×16 / 64×64 pixel-art SVG icon set (`calendar`, `location pin`, `hourglass`, `chest`, `crafting table`, `book`, `grass block`, `flag`, `pickaxe`, `leaf`, `crossed pickaxes`, `signal`, `fullscreen`, `menu`, `alert`).

To replace any graphic with real custom artwork later, export an `.svg` or `.png` and swap the corresponding component or `<svg>` inside this folder while keeping its exported component name and props.
