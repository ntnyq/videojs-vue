import type { ComputedRef } from 'vue'
import { useStoreSelection } from '../composables/useStoreSelection'
import { useTarget } from '../player/context'
import { createLiveVideoPlayerActions } from './actions'
import { LIVE_VIDEO_PLAYER_CONTEXT } from './context'
import type {
  LiveVideoPlayerActions,
  LiveVideoPlayerState,
  LiveVideoPlayerTarget,
} from './types'

/**
 * Subscribes to a selection from the upstream live video snapshot. Object selections
 * should preserve their identity while the selected fields are unchanged.
 * @template Selected - Value returned by the selector.
 * @param selector - Reads from the latest immutable playback snapshot.
 * @param target - Player handle, ref, or getter. Omit it to inject the enclosing `LiveVideoPlayerRoot`.
 * @returns A readonly computed selection, or `undefined` while the player is unavailable.
 *
 * @example
 *
 * ```typescript
 * import { useLiveVideoPlayerState } from 'videojs-vue/live'
 *
 * // During setup inside LiveVideoPlayerRoot:
 * const paused = useLiveVideoPlayerState(state => state.paused)
 * // paused.value tracks playback and is undefined until the store is ready.
 * ```
 */
export function useLiveVideoPlayerState<Selected>(
  selector: (state: LiveVideoPlayerState) => Selected,
  target?: LiveVideoPlayerTarget,
): ComputedRef<Selected | undefined> {
  const player = useTarget(
    LIVE_VIDEO_PLAYER_CONTEXT,
    'LiveVideoPlayerRoot',
    target,
  )

  return useStoreSelection(() => player.value?.store, selector)
}

/**
 * Resolves the active live video store on every call. Commands fail immediately if the
 * player is unavailable.
 * @param target - Player handle, ref, or getter. Omit it to inject the enclosing `LiveVideoPlayerRoot`.
 * @returns Playback commands that preserve the upstream return values and rejection reasons.
 *
 * @example
 *
 * ```typescript
 * import { useLiveVideoPlayerActions } from 'videojs-vue/live'
 *
 * // During setup inside LiveVideoPlayerRoot:
 * const actions = useLiveVideoPlayerActions()
 * // Call from an event handler after the player emits ready.
 * const play = async () => {
 *   await actions.play() // Starts the active live stream.
 * }
 * ```
 */
export function useLiveVideoPlayerActions(
  target?: LiveVideoPlayerTarget,
): LiveVideoPlayerActions {
  const player = useTarget(
    LIVE_VIDEO_PLAYER_CONTEXT,
    'LiveVideoPlayerRoot',
    target,
  )

  return createLiveVideoPlayerActions(() => player.value?.store ?? null)
}

export type {
  LiveVideoPlayerActions,
  LiveVideoPlayerHandle,
  LiveVideoPlayerState,
  LiveVideoPlayerStore,
  LiveVideoPlayerTarget,
} from './types'
