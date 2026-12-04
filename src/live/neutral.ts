import { createLiveVideoPlayer } from './createLiveVideoPlayer'
import { NeutralLiveVideoSkin } from './skins/neutral'

export type { LiveVideoMediaComponent } from './createLiveVideoPlayer'
export type * from './types'
/**
 * Ready-to-use live video player with the neutral skin.
 */
export const LiveVideoPlayer = /* @__PURE__ */ createLiveVideoPlayer(
  'NeutralLiveVideoPlayer',
  { neutral: NeutralLiveVideoSkin },
  'neutral',
)
