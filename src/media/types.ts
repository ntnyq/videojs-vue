/**
 * Media element contract shared by native playback and custom adapters.
 * Adapter-specific APIs remain on their respective element types.
 */
export interface PlayerMedia extends HTMLElement {
  /**
   * Current media source URL as exposed by the element.
   */
  src: string
  /**
   * Linear output volume on a scale from 0 (silent) to 1 (full volume).
   */
  volume: number
  /**
   * Whether audio output is muted independently of the volume level.
   */
  muted: boolean
  /**
   * Playback speed as a multiplier of the normal speed (1).
   */
  playbackRate: number
  /**
   * Whether playback is currently paused.
   */
  readonly paused: boolean
  /**
   * Playback position in seconds on the media timeline.
   */
  readonly currentTime: number
  /**
   * Current media error, or `null` when the element has no error.
   */
  readonly error: MediaError | null
  /**
   * Requests playback.
   * @returns A promise that resolves when playback starts or rejects if playback cannot start.
   */
  play: () => Promise<void>
  /**
   * Pauses playback.
   */
  pause: () => void
}

/**
 * Options for a native `<track>` child of the media element.
 */
export interface MediaTrack {
  /**
   * URL of the text track resource.
   */
  src: string
  /**
   * How the browser uses the text track.
   * @default 'subtitles' (native track element)
   */
  kind?: 'subtitles' | 'captions' | 'descriptions' | 'chapters' | 'metadata'
  /**
   * BCP 47 language tag for the track. Native subtitle tracks require a language.
   */
  srclang?: string
  /**
   * Human-readable track name shown in track selection controls.
   */
  label?: string
  /**
   * Marks this track as the default candidate for its kind, subject to user
   * preferences.
   * @default false
   */
  default?: boolean
}
