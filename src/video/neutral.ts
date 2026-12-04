import { createVideoPlayer } from './createVideoPlayer'
import { NeutralVideoSkin } from './skins/neutral'

export type { VideoMediaComponent } from './createVideoPlayer'
export type * from './types'
/**
 * Ready-to-use on-demand video player with the neutral skin.
 */
export const VideoPlayer = /* @__PURE__ */ createVideoPlayer(
  'NeutralVideoPlayer',
  { neutral: NeutralVideoSkin },
  'neutral',
)
