import { createPlaybackActions, requirePlayerStore } from '../player/actions'
import type { LiveVideoPlayerActions, LiveVideoPlayerStore } from './types'

/**
 * Builds live video playback commands that resolve the active store on each call,
 * including after a player is remounted.
 * @param getStore - Reads the active store or returns `null` when unavailable.
 * @returns The playback and presentation commands for the current store.
 *
 * @example
 *
 * ```typescript
 * const actions = createLiveVideoPlayerActions(() => player.store)
 * await actions.play() // Starts the active live stream.
 * ```
 */
export function createLiveVideoPlayerActions(
  getStore: () => LiveVideoPlayerStore | null,
): LiveVideoPlayerActions {
  const requireStore = () => requirePlayerStore(getStore)

  return {
    ...createPlaybackActions(getStore),
    async requestFullscreen() {
      return await requireStore().requestFullscreen()
    },
    async exitFullscreen() {
      return await requireStore().exitFullscreen()
    },
    async requestPictureInPicture() {
      return await requireStore().requestPictureInPicture()
    },
    async exitPictureInPicture() {
      return await requireStore().exitPictureInPicture()
    },
  }
}
