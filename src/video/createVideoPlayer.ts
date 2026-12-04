import { defineComponent, h, shallowRef } from 'vue'
import type { Component, PropType } from 'vue'
import { MEDIA_EVENTS } from '../media/events'
import type { MediaEventName } from '../media/events'
import { videoMediaProps } from '../media/props'
import { Video } from '../media/Video'
import { createVideoPlayerActions } from './actions'
import type { VideoPlayerHandle } from './types'
import { VideoPlayerRoot, videoPlayerEmits } from './VideoPlayerRoot'

/**
 * Supported media components share the Video props, events and context contract.
 */
export type VideoMediaComponent = typeof Video

/**
 * Skin names supported by the on-demand video player factory.
 */
type VideoSkin = 'default' | 'neutral' | 'compat' | 'legacy'

/**
 * Inferred Vue component type before augmenting its instance with the on-demand video
 * handle.
 */
type BaseVideoPlayer = ReturnType<typeof createBaseVideoPlayer>

/**
 * Retains Vue's component options while exposing the player handle and bound skins on
 * the instance.
 */
export type PlayerComponent<Skin extends VideoSkin> = Omit<
  BaseVideoPlayer,
  never
> &
  (new () => InstanceType<BaseVideoPlayer> &
    VideoPlayerHandle & {
      $props: { skin?: Skin }
    })

/**
 * Creates the on-demand video player component exposed by a preset entry point.
 * @template Skin - Skin names provided by this entry point.
 * @param componentName - Vue component name used for diagnostics and devtools.
 * @param skins - Components indexed by their supported skin names.
 * @param initialSkin - Skin selected by default and used for unknown runtime values.
 * @returns A component whose `skin` prop is typed to the supplied skins.
 *
 * @example
 *
 * ```typescript
 * import { DefaultVideoSkin } from 'videojs-vue/video/skins/default'
 *
 * const Player = createVideoPlayer('DefaultVideoPlayer', { default: DefaultVideoSkin }, 'default')
 * // Player accepts 'default' as its skin and exposes the playback handle through its ref.
 * ```
 */
export function createVideoPlayer<Skin extends VideoSkin>(
  componentName: string,
  skins: Record<Skin, Component>,
  initialSkin: NoInfer<Skin>,
): PlayerComponent<Skin> {
  const component: Omit<BaseVideoPlayer, never> = createBaseVideoPlayer(
    componentName,
    skins,
    initialSkin,
  )

  return component as PlayerComponent<Skin>
}

/**
 * Builds the Vue component that composes the on-demand video root, selected skin, and
 * media component.
 * @template Skin - Skin names provided by this entry point.
 * @param componentName - Vue component name used for diagnostics and devtools.
 * @param skins - Components indexed by their supported skin names.
 * @param initialSkin - Skin selected by default and used for unknown runtime values.
 * @returns The component with runtime prop and event forwarding.
 */
function createBaseVideoPlayer<Skin extends VideoSkin>(
  componentName: string,
  skins: Record<Skin, Component>,
  initialSkin: NoInfer<Skin>,
) {
  return defineComponent({
    name: componentName,
    inheritAttrs: false,
    props: {
      ...videoMediaProps,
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
        type: Object as PropType<VideoMediaComponent>,
        default: (): VideoMediaComponent => Video,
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
    emits: videoPlayerEmits,
    setup(props, { attrs, slots, emit, expose }) {
      const root = shallowRef<VideoPlayerHandle | null>(null)

      const handle: VideoPlayerHandle = {
        get element() {
          return root.value?.element ?? null
        },
        get store() {
          return root.value?.store ?? null
        },
        get media() {
          return root.value?.media ?? null
        },
        ...createVideoPlayerActions(() => root.value?.store ?? null),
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
          VideoPlayerRoot,
          {
            ...listeners,
            ref: root,
            title: props.title,
            poster: props.poster,
            onReady: () => emit('ready', handle),
            'onUpdate:volume': (volume: number) =>
              emit('update:volume', volume),
            'onUpdate:muted': (muted: boolean) => emit('update:muted', muted),
            'onUpdate:playbackRate': (rate: number) =>
              emit('update:playbackRate', rate),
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
                    playbackRate: props.playbackRate,
                  }),
              }),
          },
        )
    },
  })
}
