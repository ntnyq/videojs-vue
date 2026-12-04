import { createVideoPlayer } from './createVideoPlayer'
import { DefaultVideoSkin, NeutralVideoSkin } from './skins'

export type { VideoMediaComponent } from './createVideoPlayer'
/**
 * Ready-to-use on-demand video player with the default and neutral skins. The default
 * skin is selected when `skin` is omitted.
 */
export const VideoPlayer = /* @__PURE__ */ createVideoPlayer(
  'VideoPlayer',
  { default: DefaultVideoSkin, neutral: NeutralVideoSkin },
  'default',
)
