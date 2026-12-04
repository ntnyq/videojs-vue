import type { AudioPlayerStore } from '@videojs/html'
import { computed, inject, toValue } from 'vue'
import type { InjectionKey, MaybeRefOrGetter } from 'vue'
import type { MediaEventName } from '../media/events'
import type { PlayerMedia } from '../media/types'

/**
 * Subset of the upstream store used to synchronize settings with the active media. Live
 * stores can omit playback speed.
 */
export type MediaSettingsStore = Pick<
  AudioPlayerStore,
  'target' | 'volume' | 'muted' | 'setVolume' | 'setMuted'
> &
  Partial<Pick<AudioPlayerStore, 'setPlaybackRate'>>

/**
 * Connection between a player root and its currently bound media component.
 */
interface MediaContext {
  /**
   * Live view of the player’s active media and settings store.
   */
  handle: {
    /**
     * Media registered with the active player, or `null` when unavailable.
     */
    readonly media: PlayerMedia | null
    /**
     * Settings store for the active player, or `null` when unavailable.
     */
    readonly store: MediaSettingsStore | null
  }
  /**
   * Registers or clears the currently active media.
   * @param media - Element to register, or `null` to clear it.
   */
  setMedia: (media: PlayerMedia | null) => void
  /**
   * Forwards a media event to the player root.
   * @param name - Event name from the media event list.
   * @param event - Original DOM event.
   */
  onMediaEvent: (name: MediaEventName, event: Event) => void
}
/**
 * Injection key shared by player roots and media wrappers.
 */
export const MEDIA_CONTEXT: InjectionKey<MediaContext> =
  Symbol('videojs-vue.media')

/**
 * Normalizes an explicit player target or injects the enclosing player handle during
 * setup.
 * @template Handle - Handle type associated with the injection key.
 * @param key - Injection key for this player kind.
 * @param rootName - Expected provider name used in the missing-context error.
 * @param target - Player handle, ref, or getter. Omit it to use injection.
 * @returns A computed handle that tracks changes to an explicit target.
 * @throws If the target is omitted and no matching player context is available.
 *
 * @example
 *
 * ```typescript
 * const player = useTarget(MEDIA_CONTEXT, 'VideoPlayerRoot')
 * const media = computed(() => player.value?.handle.media) // Tracks the active media during setup.
 * ```
 */
export function useTarget<Handle>(
  key: InjectionKey<Handle>,
  rootName: string,
  target?: MaybeRefOrGetter<Handle | null | undefined>,
) {
  if (target !== undefined) {
    return computed(() => toValue(target))
  }

  const handle = inject(key, null)

  if (!handle) {
    throw new Error(
      `[videojs-vue] Use this composable inside ${rootName} or pass a player ref.`,
    )
  }

  return computed(() => handle)
}
