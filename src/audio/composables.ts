import type { ComputedRef } from 'vue'
import { useStoreSelection } from '../composables/useStoreSelection'
import { createOnDemandPlayerActions } from '../player/actions'
import { useTarget } from '../player/context'
import { AUDIO_PLAYER_CONTEXT } from './context'
import type {
  AudioPlayerActions,
  AudioPlayerState,
  AudioPlayerTarget,
} from './types'

/**
 * Subscribes to a selection from the upstream audio snapshot. Object selections should
 * preserve their identity while the selected fields are unchanged.
 * @template Selected - Value returned by the selector.
 * @param selector - Reads from the latest immutable playback snapshot.
 * @param target - Player handle, ref, or getter. Omit it to inject the enclosing `AudioPlayerRoot`.
 * @returns A readonly computed selection, or `undefined` while the player is unavailable.
 *
 * @example
 *
 * ```typescript
 * import { useAudioPlayerState } from 'videojs-vue/audio'
 *
 * // During setup inside AudioPlayerRoot:
 * const paused = useAudioPlayerState(state => state.paused)
 * // paused.value tracks playback and is undefined until the store is ready.
 * ```
 */
export function useAudioPlayerState<Selected>(
  selector: (state: AudioPlayerState) => Selected,
  target?: AudioPlayerTarget,
): ComputedRef<Selected | undefined> {
  const player = useTarget(AUDIO_PLAYER_CONTEXT, 'AudioPlayerRoot', target)

  return useStoreSelection(() => player.value?.store, selector)
}

/**
 * Resolves the active audio store on every call. Commands fail immediately if the
 * player is unavailable.
 * @param target - Player handle, ref, or getter. Omit it to inject the enclosing `AudioPlayerRoot`.
 * @returns Playback commands that preserve the upstream return values and rejection reasons.
 *
 * @example
 *
 * ```typescript
 * import { useAudioPlayerActions } from 'videojs-vue/audio'
 *
 * // During setup inside AudioPlayerRoot:
 * const actions = useAudioPlayerActions()
 * // Call from an event handler after the player emits ready.
 * const speedUp = () => {
 *   actions.setPlaybackRate(1.5) // Requests playback at one and a half times normal speed.
 * }
 * ```
 */
export function useAudioPlayerActions(
  target?: AudioPlayerTarget,
): AudioPlayerActions {
  const player = useTarget(AUDIO_PLAYER_CONTEXT, 'AudioPlayerRoot', target)

  return createOnDemandPlayerActions(() => player.value?.store ?? null)
}

export type {
  AudioPlayerActions,
  AudioPlayerHandle,
  AudioPlayerState,
  AudioPlayerStore,
  AudioPlayerTarget,
} from './types'
