import { createLiveVideoPlayer } from './createLiveVideoPlayer'
import { DefaultLiveVideoSkin } from './skins/default'
import { NeutralLiveVideoSkin } from './skins/neutral'

export type { LiveVideoMediaComponent } from './createLiveVideoPlayer'
/**
 * Ready-to-use live video player with the default and neutral skins. The default skin
 * is selected when `skin` is omitted.
 */
export const LiveVideoPlayer = /* @__PURE__ */ createLiveVideoPlayer(
  'LiveVideoPlayer',
  { default: DefaultLiveVideoSkin, neutral: NeutralLiveVideoSkin },
  'default',
)
