import type { InjectionKey } from 'vue'
import type { LiveVideoPlayerHandle } from './types'

/**
 * Injection key for the nearest live video player root’s handle.
 */
export const LIVE_VIDEO_PLAYER_CONTEXT: InjectionKey<LiveVideoPlayerHandle> =
  Symbol('videojs-vue.live')
