import {
  nextTick,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  provide,
  shallowRef,
} from 'vue'
import type { ShallowRef } from 'vue'
import type { MediaEventName } from '../media/events'
import type { PlayerMedia } from '../media/types'
import type { PlaybackActions } from './actions'
import { MEDIA_CONTEXT } from './context'
import type { MediaSettingsStore } from './context'

/**
 * Hooks for forwarding shared lifecycle, media, and confirmed settings events to a
 * player component.
 */
interface RootCallbacks {
  /**
   * Called when the root publishes an active upstream store.
   */
  onReady: () => void
  /**
   * Forwards each event emitted by the currently bound media.
   * @param name - Public media event name.
   * @param event - Original DOM event.
   */
  onMediaEvent: (name: MediaEventName, event: Event) => void
  /**
   * Reports a confirmed change in the media’s volume.
   * @param volume - Linear volume from 0 to 1.
   */
  onVolume: (volume: number) => void
  /**
   * Reports a confirmed change in the media’s mute state.
   * @param muted - Whether audio output is muted.
   */
  onMuted: (muted: boolean) => void
  /**
   * Reports a confirmed playback speed change for presets that support it.
   * @param rate - Current speed as a multiplier of normal playback.
   */
  onPlaybackRate?: (rate: number) => void
}

/**
 * Connects a Vue player root to its upstream store and keeps the exposed handle in sync
 * with activation, deactivation, and media events.
 * @template Store - Store supplied by the active upstream preset.
 * @template Element - Custom element that owns the store and exposes its first update.
 * @template Actions - Commands exposed by the Vue player handle.
 * @param createActions - Builds commands that read the current store on every call.
 * @param callbacks - Receives lifecycle, media, and confirmed settings events.
 * @returns A root element ref and a handle that reflects the current activation.
 *
 * @example
 *
 * ```typescript
 * const { element, handle } = usePlayerRoot<
 *   VideoPlayerStore, VideoPlayerElement, VideoPlayerActions
 * >(createVideoPlayerActions, {
 *   onReady: () => console.log(handle.store),
 *   onMediaEvent: () => {},
 *   onVolume: () => {},
 *   onMuted: () => {},
 * })
 * return () => h('video-player', { ref: element }) // Publishes the store after mount.
 * ```
 */
export function usePlayerRoot<
  Store extends PlaybackActions & MediaSettingsStore,
  Element extends HTMLElement & {
    readonly store: Store
    readonly updateComplete: Promise<boolean>
  },
  Actions extends PlaybackActions,
>(
  createActions: (getStore: () => Store | null) => Actions,
  callbacks: RootCallbacks,
): {
  element: ShallowRef<Element | null>
  handle: Actions & {
    readonly element: Element | null
    readonly store: Store | null
    readonly media: PlayerMedia | null
  }
} {
  const element: ShallowRef<Element | null> = shallowRef(null)
  const store: ShallowRef<Store | null> = shallowRef(null)
  const media = shallowRef<PlayerMedia | null>(null)

  let isActive = true
  let activation = 0

  const handle = {
    get element() {
      return store.value ? element.value : null
    },
    get store() {
      return store.value
    },
    get media() {
      return store.value ? media.value : null
    },
    ...createActions(() => store.value),
  }
  let isSettingsSyncPending = false
  let confirmedSettings:
    | { volume: number; muted: boolean; playbackRate: number }
    | undefined

  function confirmSettings() {
    if (isSettingsSyncPending) {
      return
    }

    isSettingsSyncPending = true
    nextTick(() => {
      isSettingsSyncPending = false
      const current = media.value

      if (!isActive || !current) {
        return
      }

      // Read after Vue finishes applying a batch of settings. A muted update can
      // Fire volumechange before the new volume prop has reached the media.
      const actual = {
        volume: current.volume,
        muted: current.muted,
        playbackRate: current.playbackRate,
      }

      if (actual.volume !== confirmedSettings?.volume) {
        callbacks.onVolume(actual.volume)
      }

      if (actual.muted !== confirmedSettings?.muted) {
        callbacks.onMuted(actual.muted)
      }

      if (actual.playbackRate !== confirmedSettings?.playbackRate) {
        callbacks.onPlaybackRate?.(actual.playbackRate)
      }

      confirmedSettings = actual
    })
  }

  provide(MEDIA_CONTEXT, {
    handle,
    setMedia(next) {
      media.value = next
      confirmedSettings = undefined
    },
    onMediaEvent(name, event) {
      callbacks.onMediaEvent(name, event)

      if (name === 'volumechange' || name === 'ratechange') {
        confirmSettings()
      }
    },
  })

  async function activate() {
    isActive = true
    const token = ++activation

    await nextTick()
    const current = element.value

    if (!current) {
      return
    }

    await current.updateComplete

    // A newer activation or deactivation can supersede this pending update.
    if (!isActive || token !== activation || element.value !== current) {
      return
    }

    const next = current.store

    if (store.value === next) {
      return
    }

    store.value = next
    callbacks.onReady()
  }

  function deactivate() {
    isActive = false
    activation++
    media.value?.pause()
    store.value = null
  }

  onMounted(activate)
  onActivated(activate)
  onDeactivated(deactivate)
  onBeforeUnmount(deactivate)

  return {
    element,

    handle,
  }
}
