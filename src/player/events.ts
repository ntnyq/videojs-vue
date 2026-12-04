import { mediaEmits } from '../media/events'

/**
 * Builds emit declarations shared by all player roots.
 * @template Handle - Player handle delivered by the `ready` event.
 * @returns Media events plus `ready` and volume and mute updates.
 *
 * @example
 *
 * ```typescript
 * const emits = createPlaybackEmits<LiveVideoPlayerHandle>()
 * emits['update:muted'](true) // true
 * ```
 */
export function createPlaybackEmits<Handle>() {
  return {
    ...mediaEmits,
    ready: (_player: Handle) => true,
    'update:volume': (_volume: number) => true,
    'update:muted': (_muted: boolean) => true,
  }
}

/**
 * Adds the playback speed update event to the shared player emits.
 * @template Handle - Player handle delivered by the `ready` event.
 * @returns Emit declarations for an on-demand player.
 *
 * @example
 *
 * ```typescript
 * const emits = createOnDemandPlayerEmits<VideoPlayerHandle>()
 * emits['update:playbackRate'](1.5) // true
 * ```
 */
export function createOnDemandPlayerEmits<Handle>() {
  return {
    ...createPlaybackEmits<Handle>(),
    'update:playbackRate': (_rate: number) => true,
  }
}
