import { createVideoPlayerActions } from './actions'
import { useVideoPlayerTarget } from './context'
import type { VideoPlayerActions, VideoPlayerTarget } from './types'

/**
 * Resolves the active on-demand video store on every call. Commands fail immediately if
 * the player is unavailable.
 * @param target - Player handle, ref, or getter. Omit it to inject the enclosing `VideoPlayerRoot`.
 * @returns Playback commands that preserve the upstream return values and rejection reasons.
 *
 * @example
 *
 * ```typescript
 * import { useVideoPlayerActions } from 'videojs-vue'
 *
 * // During setup inside VideoPlayerRoot:
 * const actions = useVideoPlayerActions()
 * // Call from an event handler after the player emits ready.
 * const seek = async () => {
 *   await actions.seek(30) // Seeks to 30 seconds on the active media timeline.
 * }
 * ```
 */
export function useVideoPlayerActions(
  target?: VideoPlayerTarget,
): VideoPlayerActions {
  const player = useVideoPlayerTarget(target)

  return createVideoPlayerActions(() => player.value?.store ?? null)
}
