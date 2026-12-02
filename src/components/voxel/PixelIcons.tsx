/**
 * Pixel-art icon primitives used by the voxel presentation layer.
 *
 * All components are now re-exported from the central placeholder asset set
 * in `src/assets/voxel/VoxelSprites.tsx` so the whole UI shares one crisp
 * pixel-art SVG icon calendar / location pin / hourglass / chest / crafting
 * table / book / grass block / flag / pickaxe / leaf family.
 *
 * Purely decorative SVGs — they carry no application logic.
 */

export {
  VoxelCube,
  PixelLeaf,
  PixelCalendar,
  PixelPin,
  PixelHourglass,
  PixelChest,
  PixelCraftingTable,
  PixelBook,
  PixelFlag,
  PixelPickaxe,
  PickaxesCross,
  PixelSignal,
  PixelFullscreen,
  PixelMenu,
  PixelAlert,
  type CubeTone,
} from '../../assets/voxel/VoxelSprites'

export { CUBE_TONES } from '../../assets/voxel/cubeTones'
