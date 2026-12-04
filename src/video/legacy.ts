import { createVideoPlayer } from './createVideoPlayer'
import { LegacyVideoSkin } from './skins/legacy'

export type { VideoMediaComponent } from './createVideoPlayer'

export type * from './types'

/**
 * Ready-to-use on-demand video player with the legacy skin. This entry loads the
 * light-DOM skin stylesheet.
 */
export const VideoPlayer = /* @__PURE__ */ createVideoPlayer(
  'LegacyVideoPlayer',
  { legacy: LegacyVideoSkin },
  'legacy',
)
