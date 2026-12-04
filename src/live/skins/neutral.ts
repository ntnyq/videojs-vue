import '../../register/live/neutral-skin'
import { createVideoSkin } from '../../video/skins/createVideoSkin'

/**
 * Wraps the upstream neutral live video skin and forwards the poster and thumbnail
 * slots to its native slots.
 */
export const NeutralLiveVideoSkin = /* @__PURE__ */ createVideoSkin(
  'NeutralLiveVideoSkin',
  'live-video-neutral-skin',
)
