import type { AudioPlayerStore } from '@videojs/html'
import type { AudioPlayerElement as UpstreamAudioPlayerElement } from '@videojs/html/audio'
import type { MaybeRefOrGetter } from 'vue'
import type { PlayerMedia } from '../media/types'
import type { OnDemandPlayerActions } from '../player/actions'

export type { AudioPlayerStore } from '@videojs/html'
/**
 * Readonly playback snapshot from the upstream audio player store.
 * @interface
 */
export type AudioPlayerState = AudioPlayerStore['state']
/**
 * Playback, volume, and playback speed actions exposed by an audio player.
 * @interface
 */
export type AudioPlayerActions = OnDemandPlayerActions
// Upstream 10.0.1's preset declaration loses the store type through its namespace.
/**
 * Upstream audio player element with its preset-specific store type restored.
 */
export type AudioPlayerElement = Omit<UpstreamAudioPlayerElement, 'store'> & {
  /**
   * Store owned by the upstream audio element.
   */
  readonly store: AudioPlayerStore
}

/**
 * Live getters become null when the audio player is inactive or unmounted.
 */
export interface AudioPlayerHandle extends AudioPlayerActions {
  /**
   * Root custom element, or `null` until the player is ready or while it is inactive.
   */
  readonly element: AudioPlayerElement | null
  /**
   * Active audio store, or `null` when the player is unavailable.
   */
  readonly store: AudioPlayerStore | null
  /**
   * Currently bound media element, or `null` when the player or media is unavailable.
   */
  readonly media: PlayerMedia | null
}
/**
 * Handle, Vue ref, or getter for selecting a audio player explicitly. A nullish value
 * represents an unavailable player.
 */
export type AudioPlayerTarget = MaybeRefOrGetter<
  AudioPlayerHandle | null | undefined
>
