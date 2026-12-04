import '../../register/live/skin'
import { createVideoSkin } from '../../video/skins/createVideoSkin'

/**
 * Wraps the upstream default live video skin and forwards the poster and thumbnail
 * slots to its native slots.
 */
export const DefaultLiveVideoSkin = /* @__PURE__ */ createVideoSkin(
  'DefaultLiveVideoSkin',
  'live-video-skin',
)
