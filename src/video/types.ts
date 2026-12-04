import type { VideoPlayerStore } from '@videojs/html'
import type { VideoPlayerElement as UpstreamVideoPlayerElement } from '@videojs/html/video'
import type { MaybeRefOrGetter } from 'vue'
import type { PlayerMedia } from '../media/types'

export type { MediaTrack, PlayerMedia } from '../media/types'

export type { VideoPlayerStore } from '@videojs/html'
// Upstream 10.0.1's preset declaration loses the store type through its namespace.
/**
 * Upstream on-demand video player element with its preset-specific store type restored.
 */
export type VideoPlayerElement = Omit<UpstreamVideoPlayerElement, 'store'> & {
  /**
   * Store owned by the upstream on-demand video element.
   */
  readonly store: VideoPlayerStore
}
/**
 * Readonly playback snapshot from the upstream video player store.
 * @interface
 */
export type VideoPlayerState = VideoPlayerStore['state']
/**
 * Playback, track selection, and presentation actions exposed by a video player.
 * @interface
 */
export type VideoPlayerActions = Pick<
  VideoPlayerStore,
  | 'play'
  | 'pause'
  | 'seek'
  | 'setVolume'
  | 'setMuted'
  | 'setPlaybackRate'
  | 'selectVideoRendition'
  | 'selectAudioTrack'
  | 'requestFullscreen'
  | 'exitFullscreen'
  | 'requestPictureInPicture'
  | 'exitPictureInPicture'
>

/**
 * Live getters become null when the player is inactive or unmounted.
 */
export interface VideoPlayerHandle extends VideoPlayerActions {
  /**
   * Root custom element, or `null` until the player is ready or while it is inactive.
   */
  readonly element: VideoPlayerElement | null
  /**
   * Active on-demand video store, or `null` when the player is unavailable.
   */
  readonly store: VideoPlayerStore | null
  /**
   * Currently bound media element, or `null` when the player or media is unavailable.
   */
  readonly media: PlayerMedia | null
}

/**
 * Handle, Vue ref, or getter for selecting a on-demand video player explicitly. A
 * nullish value represents an unavailable player.
 */
export type VideoPlayerTarget = MaybeRefOrGetter<
  VideoPlayerHandle | null | undefined
>
