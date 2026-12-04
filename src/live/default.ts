import { createLiveVideoPlayer } from './createLiveVideoPlayer'
import { DefaultLiveVideoSkin } from './skins/default'

export type { LiveVideoMediaComponent } from './createLiveVideoPlayer'
export type * from './types'
/**
 * Ready-to-use live video player with the default skin.
 */
export const LiveVideoPlayer = /* @__PURE__ */ createLiveVideoPlayer(
  'DefaultLiveVideoPlayer',
  { default: DefaultLiveVideoSkin },
  'default',
)
