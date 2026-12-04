import type { ExtractPropTypes, PropType } from 'vue'
import type { MediaTrack } from './types'

/**
 * Runtime prop definitions shared by the native media components and their player
 * wrappers.
 */
export const commonMediaProps = {
  /**
   * Source URL passed to the media element. Omit it when a custom adapter supplies its
   * own source.
   */
  src: String as PropType<string | undefined>,
  /**
   * Requests playback as soon as the browser permits it.
   * @default false
   */
  autoplay: Boolean,
  /**
   * Restarts playback when it reaches the end.
   * @default false
   */
  loop: Boolean,
  /**
   * Browser hint for how much media to load before playback.
   * @default 'metadata'
   */
  preload: {
    type: String as PropType<'none' | 'metadata' | 'auto'>,
    default: 'metadata',
  },
  /**
   * CORS mode for the media request. Omit it to leave the `crossorigin` attribute
   * unset.
   */
  crossorigin: String as PropType<
    '' | 'anonymous' | 'use-credentials' | undefined
  >,
  /**
   * Native text tracks to render alongside the media.
   */
  tracks: Array as PropType<readonly MediaTrack[] | undefined>,
  /**
   * Volume to apply, clamped to the range from 0 to 1. Omitted and non-finite values
   * leave the current level in place.
   */
  volume: Number as PropType<number | undefined>,
  /**
   * Mute state to apply. When omitted, volume updates preserve the current mute state.
   * @default undefined
   */
  muted: { type: Boolean as PropType<boolean | undefined>, default: undefined },
  /**
   * Positive, finite playback speed multiplier. Omit it to leave the current speed in
   * place.
   */
  playbackRate: Number as PropType<number | undefined>,
} as const
/**
 * Common media settings plus the poster and inline playback options for video.
 */
export const videoMediaProps = {
  ...commonMediaProps,
  /**
   * Image URL displayed by the video element before playback.
   */
  poster: String as PropType<string | undefined>,
  /**
   * Requests inline playback, particularly on mobile browsers.
   * @default true
   */
  playsinline: { type: Boolean, default: true },
} as const
/**
 * Resolved Vue props for audio and video media components, including Vue defaults.
 */
export type CommonMediaProps = ExtractPropTypes<typeof commonMediaProps>
/**
 * Resolved Vue props for the video media components, including Vue defaults.
 */
export type VideoMediaProps = ExtractPropTypes<typeof videoMediaProps>
