import '../../register/audio/neutral-skin'
import { createAudioSkin } from './createAudioSkin'

/**
 * Wraps the upstream neutral audio skin and forwards the poster slot to its native
 * slots.
 */
export const NeutralAudioSkin = /* @__PURE__ */ createAudioSkin(
  'NeutralAudioSkin',
  'audio-neutral-skin',
)
