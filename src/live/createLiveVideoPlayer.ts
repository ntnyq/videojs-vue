import { defineComponent, h, shallowRef } from 'vue'
import type { Component, PropType } from 'vue'
import { MEDIA_EVENTS } from '../media/events'
import type { MediaEventName } from '../media/events'
import { Video } from '../media/Video'
import { createLiveVideoPlayerActions } from './actions'
import {
  LiveVideoPlayerRoot,
  liveVideoPlayerEmits,
} from './LiveVideoPlayerRoot'
import { liveVideoMediaProps } from './props'
import type { LiveVideoPlayerHandle } from './types'

/**
 * Supported media components share the Video props, events and context contract.
 */
export type LiveVideoMediaComponent = typeof Video

/**
 * Skin names supported by the live video player factory.
 */
type VideoSkin = 'default' | 'neutral'

/**
 * Inferred Vue component type before augmenting its instance with the live video
 * handle.
 */
type BaseLiveVideoPlayer = ReturnType<typeof createBaseLiveVideoPlayer>

/**
 * Retains Vue's component options while exposing the player handle and bound skins on
 * the instance.
 */
export type PlayerComponent<Skin extends VideoSkin> = Omit<
  BaseLiveVideoPlayer,
  never
> &
  (new () => InstanceType<BaseLiveVideoPlayer> &
    LiveVideoPlayerHandle & {
      $props: { skin?: Skin }
    })

/**
 * Creates the live video player component exposed by a preset entry point.
 * @template Skin - Skin names provided by this entry point.
 * @param componentName - Vue component name used for diagnostics and devtools.
 * @param skins - Components indexed by their supported skin names.
 * @param initialSkin - Skin selected by default and used for unknown runtime values.
 * @returns A component whose `skin` prop is typed to the supplied skins.
 *
 * @example
 *
 * ```typescript
 * import { DefaultLiveVideoSkin } from 'videojs-vue/live/skins/default'
 *
 * const Player = createLiveVideoPlayer('DefaultLiveVideoPlayer', { default: DefaultLiveVideoSkin }, 'default')
 * // Player accepts 'default' as its skin and exposes the playback handle through its ref.
 * ```
 */
export function createLiveVideoPlayer<Skin extends VideoSkin>(
  componentName: string,
  skins: Record<Skin, Component>,
  initialSkin: NoInfer<Skin>,
): PlayerComponent<Skin> {
  const component: Omit<BaseLiveVideoPlayer, never> = createBaseLiveVideoPlayer(
    componentName,
    skins,
    initialSkin,
  )

  return component as PlayerComponent<Skin>
}

/**
 * Builds the Vue component that composes the live video root, selected skin, and media
 * component.
 * @template Skin - Skin names provided by this entry point.
 * @param componentName - Vue component name used for diagnostics and devtools.
 * @param skins - Components indexed by their supported skin names.
 * @param initialSkin - Skin selected by default and used for unknown runtime values.
 * @returns The component with runtime prop and event forwarding.
 */
function createBaseLiveVideoPlayer<Skin extends VideoSkin>(
  componentName: string,
  skins: Record<Skin, Component>,
  initialSkin: NoInfer<Skin>,
) {
  return defineComponent({
    name: componentName,
    inheritAttrs: false,
    props: {
      ...liveVideoMediaProps,
      /**
       * Title forwarded to the player root for display by the skin.
       */
      title: String,
      /**
       * Media component rendered inside the skin. The component must accept this
       * player’s media props and forward its events.
       * @default Video
       */
      media: {
        type: Object as PropType<LiveVideoMediaComponent>,
        default: (): LiveVideoMediaComponent => Video,
      },
      /**
       * Name of a skin included by this entry point. The factory’s initial skin is used
       * when omitted.
       */
      skin: {
        type: String as PropType<VideoSkin>,
        default: initialSkin as VideoSkin,
      },
    },
    emits: liveVideoPlayerEmits,
    setup(props, { attrs, slots, emit, expose }) {
      const root = shallowRef<LiveVideoPlayerHandle | null>(null)

      const handle: LiveVideoPlayerHandle = {
        get element() {
          return root.value?.element ?? null
        },
        get store() {
          return root.value?.store ?? null
        },
        get media() {
          return root.value?.media ?? null
        },
        ...createLiveVideoPlayerActions(() => root.value?.store ?? null),
      }

      expose(handle)

      const emitMedia = emit as (name: MediaEventName, event: Event) => void

      const listeners = Object.fromEntries(
        MEDIA_EVENTS.map(name => [
          `on${name.charAt(0).toUpperCase()}${name.slice(1)}`,
          (event: Event) => emitMedia(name, event),
        ]),
      )

      return () =>
        h(
          LiveVideoPlayerRoot,
          {
            ...listeners,
            ref: root,
            title: props.title,
            poster: props.poster,
            onReady: () => emit('ready', handle),
            'onUpdate:volume': (volume: number) =>
              emit('update:volume', volume),
            'onUpdate:muted': (muted: boolean) => emit('update:muted', muted),
          },
          {
            default: () =>
              h(skins[props.skin as Skin] ?? skins[initialSkin], attrs, {
                poster: slots['poster'],
                thumbnail: slots['thumbnail'],
                default: () =>
                  h(props.media, {
                    src: props.src,
                    poster: props.poster,
                    autoplay: props.autoplay,
                    loop: props.loop,
                    preload: props.preload,
                    playsinline: props.playsinline,
                    crossorigin: props.crossorigin,
                    tracks: props.tracks,
                    volume: props.volume,
                    muted: props.muted,
                  }),
              }),
          },
        )
    },
  })
}
