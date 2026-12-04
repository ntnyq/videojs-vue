import '../../register/audio/skin'
import { createAudioSkin } from './createAudioSkin'

/**
 * Wraps the upstream default audio skin and forwards the poster slot to its native
 * slots.
 */
export const DefaultAudioSkin = /* @__PURE__ */ createAudioSkin(
  'DefaultAudioSkin',
  'audio-skin',
)
