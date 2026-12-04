import type { ComputedRef } from 'vue'
import { useStoreSelection } from '../composables/useStoreSelection'
import { useVideoPlayerTarget } from './context'
import type { VideoPlayerState, VideoPlayerTarget } from './types'

/**
 * Subscribes to a selection from the upstream on-demand video snapshot. Object
 * selections should preserve their identity while the selected fields are unchanged.
 * @template Selected - Value returned by the selector.
 * @param selector - Reads from the latest immutable playback snapshot.
 * @param target - Player handle, ref, or getter. Omit it to inject the enclosing `VideoPlayerRoot`.
 * @returns A readonly computed selection, or `undefined` while the player is unavailable.
 *
 * @example
 *
 * ```typescript
 * import { useVideoPlayerState } from 'videojs-vue'
 *
 * // During setup inside VideoPlayerRoot:
 * const paused = useVideoPlayerState(state => state.paused)
 * // paused.value tracks playback and is undefined until the store is ready.
 * ```
 */
export function useVideoPlayerState<Selected>(
  selector: (state: VideoPlayerState) => Selected,
  target?: VideoPlayerTarget,
): ComputedRef<Selected | undefined> {
  const player = useVideoPlayerTarget(target)

  return useStoreSelection(() => player.value?.store, selector)
}
