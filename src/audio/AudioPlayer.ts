import { createAudioPlayer } from './createAudioPlayer'
import { DefaultAudioSkin, NeutralAudioSkin } from './skins'

export type { AudioMediaComponent } from './createAudioPlayer'
/**
 * Ready-to-use audio player with the default and neutral skins. The default skin is
 * selected when `skin` is omitted.
 */
export const AudioPlayer = /* @__PURE__ */ createAudioPlayer(
  'AudioPlayer',
  { default: DefaultAudioSkin, neutral: NeutralAudioSkin },
  'default',
)
