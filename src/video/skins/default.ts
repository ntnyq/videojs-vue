import '../../register/video/skin'
import { createVideoSkin } from './createVideoSkin'

/**
 * Wraps the upstream default on-demand video skin and forwards the poster and thumbnail
 * slots to its native slots.
 */
export const DefaultVideoSkin = /* @__PURE__ */ createVideoSkin(
  'DefaultVideoSkin',
  'video-skin',
)
