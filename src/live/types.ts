import type { LiveVideoPlayerStore } from '@videojs/html'
import type { LiveVideoPlayerElement as UpstreamLiveVideoPlayerElement } from '@videojs/html/live-video'
import type { MaybeRefOrGetter } from 'vue'
import type { PlayerMedia } from '../media/types'

export type { LiveVideoPlayerStore } from '@videojs/html'
/**
 * Readonly playback snapshot from the upstream live video player store.
 * @interface
 */
export type LiveVideoPlayerState = LiveVideoPlayerStore['state']
/**
 * Playback and presentation actions exposed by a live video player.
 * @interface
 */
export type LiveVideoPlayerActions = Pick<
  LiveVideoPlayerStore,
  | 'play'
  | 'pause'
  | 'seek'
  | 'setVolume'
  | 'setMuted'
  | 'requestFullscreen'
  | 'exitFullscreen'
  | 'requestPictureInPicture'
  | 'exitPictureInPicture'
>
// Upstream 10.0.1's preset declaration loses the store type through its namespace.
/**
 * Upstream live video player element with its preset-specific store type restored.
 */
export type LiveVideoPlayerElement = Omit<
  UpstreamLiveVideoPlayerElement,
  'store'
> & {
  /**
   * Store owned by the upstream live video element.
   */
  readonly store: LiveVideoPlayerStore
}

/**
 * Getters return null while the live player is inactive or unmounted.
 */
export interface LiveVideoPlayerHandle extends LiveVideoPlayerActions {
  /**
   * Root custom element, or `null` until the player is ready or while it is inactive.
   */
  readonly element: LiveVideoPlayerElement | null
  /**
   * Active live video store, or `null` when the player is unavailable.
   */
  readonly store: LiveVideoPlayerStore | null
  /**
   * Currently bound media element, or `null` when the player or media is unavailable.
   */
  readonly media: PlayerMedia | null
}
/**
 * Handle, Vue ref, or getter for selecting a live video player explicitly. A nullish
 * value represents an unavailable player.
 */
export type LiveVideoPlayerTarget = MaybeRefOrGetter<
  LiveVideoPlayerHandle | null | undefined
>
