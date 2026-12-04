import '../../register/video/neutral-skin'
import { createVideoSkin } from './createVideoSkin'

/**
 * Wraps the upstream neutral on-demand video skin and forwards the poster and thumbnail
 * slots to its native slots.
 */
export const NeutralVideoSkin = /* @__PURE__ */ createVideoSkin(
  'NeutralVideoSkin',
  'video-neutral-skin',
)
