import '../../register/video/compat-skin'
import { createVideoSkin } from './createVideoSkin'

/**
 * Wraps the upstream compat on-demand video skin and forwards the poster and thumbnail
 * slots to its native slots.
 */
export const CompatVideoSkin = /* @__PURE__ */ createVideoSkin(
  'CompatVideoSkin',
  'video-compat-skin',
)
