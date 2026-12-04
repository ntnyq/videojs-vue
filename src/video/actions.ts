import {
  createOnDemandPlayerActions,
  requirePlayerStore,
} from '../player/actions'
import type { VideoPlayerActions, VideoPlayerStore } from './types'

/**
 * Builds on-demand video playback commands that resolve the active store on each call,
 * including after a player is remounted.
 * @param getStore - Reads the active store or returns `null` when unavailable.
 * @returns The playback and presentation commands for the current store.
 *
 * @example
 *
 * ```typescript
 * const actions = createVideoPlayerActions(() => player.store)
 * await actions.seek(30) // Seeks to 30 seconds on the active media timeline.
 * ```
 */
export function createVideoPlayerActions(
  getStore: () => VideoPlayerStore | null,
): VideoPlayerActions {
  const requireStore = () => requirePlayerStore(getStore)

  return {
    ...createOnDemandPlayerActions(getStore),

    selectVideoRendition(id) {
      return requireStore().selectVideoRendition(id)
    },
    selectAudioTrack(id) {
      return requireStore().selectAudioTrack(id)
    },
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
