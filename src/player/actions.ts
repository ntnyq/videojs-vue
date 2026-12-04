import type { AudioPlayerStore } from '@videojs/html'

/**
 * Playback commands shared by on-demand and live players.
 */
export type PlaybackActions = Pick<
  AudioPlayerStore,
  'play' | 'pause' | 'seek' | 'setVolume' | 'setMuted'
>

/**
 * Playback commands for on-demand media, including playback speed.
 */
export type OnDemandPlayerActions = Pick<
  AudioPlayerStore,
  'play' | 'pause' | 'seek' | 'setVolume' | 'setMuted' | 'setPlaybackRate'
>

/**
 * Reads the active store and fails immediately when playback commands are unavailable.
 * @template Store - Store or subset of actions required by the caller.
 * @param getStore - Reads the store for the currently active player.
 * @returns The active store.
 * @throws If the player has no active store.
 *
 * @example
 *
 * ```typescript
 * const store = requirePlayerStore(() => player.store)
 * store.pause() // Pauses the active player.
 * ```
 */
export function requirePlayerStore<Store>(getStore: () => Store | null): Store {
  const store = getStore()

  if (!store) {
    throw new Error('[videojs-vue] Player is not ready or is inactive.')
  }

  return store
}

/**
 * Resolves the active store on every call. Commands fail immediately when the player is
 * unavailable.
 * @param getStore - Reads the current store or returns `null` when unavailable.
 * @returns Shared playback commands for the current store.
 *
 * @example
 *
 * ```typescript
 * const actions = createPlaybackActions(() => player.store)
 * await actions.seek(30) // Seeks to 30 seconds on the active media timeline.
 * ```
 */
export function createPlaybackActions(
  getStore: () => PlaybackActions | null,
): PlaybackActions {
  const requireStore = () => requirePlayerStore(getStore)

  return {
    async play() {
      return await requireStore().play()
    },
    pause() {
      return requireStore().pause()
    },
    async seek(time) {
      return await requireStore().seek(time)
    },
    setVolume(volume) {
      return requireStore().setVolume(volume)
    },
    setMuted(muted) {
      return requireStore().setMuted(muted)
    },
  }
}

/**
 * Adds playback speed to the shared playback commands for on-demand media.
 * @param getStore - Reads the active on-demand store.
 * @returns On-demand commands that resolve the store on each call.
 *
 * @example
 *
 * ```typescript
 * const actions = createOnDemandPlayerActions(() => player.store)
 * actions.setPlaybackRate(1.5) // Requests playback at one and a half times normal speed.
 * ```
 */
export function createOnDemandPlayerActions(
  getStore: () => AudioPlayerStore | null,
): OnDemandPlayerActions {
  return {
    ...createPlaybackActions(getStore),
    setPlaybackRate(rate) {
      return requirePlayerStore(getStore).setPlaybackRate(rate)
    },
  }
}
