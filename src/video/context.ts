import type { InjectionKey } from 'vue'
import { useTarget } from '../player/context'
import type { VideoPlayerHandle, VideoPlayerTarget } from './types'

/**
 * Injection key for the nearest on-demand video player root’s handle.
 */
export const VIDEO_PLAYER_CONTEXT: InjectionKey<VideoPlayerHandle> =
  Symbol('videojs-vue.video')

/**
 * Resolves an explicit video player target or injects the nearest video player root
 * during setup.
 * @param target - Player handle, ref, or getter. Omit it to use injection.
 * @returns A computed handle that follows the selected player.
 *
 * @example
 *
 * ```typescript
 * import { computed } from 'vue'
 *
 * // In setup inside VideoPlayerRoot.
 * const player = useVideoPlayerTarget()
 * const media = computed(() => player.value?.media) // Tracks the active media element.
 * ```
 */
export function useVideoPlayerTarget(target?: VideoPlayerTarget) {
  return useTarget(VIDEO_PLAYER_CONTEXT, 'VideoPlayerRoot', target)
}
