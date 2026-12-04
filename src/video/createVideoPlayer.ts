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

type VideoSkin = 'default' | 'neutral' | 'compat' | 'legacy'

type BaseVideoPlayer = ReturnType<typeof createBaseVideoPlayer>

/**
 * Retains Vue's component options while exposing the player handle and bound skins on the instance.
 */
export type PlayerComponent<Skin extends VideoSkin> = Omit<
  BaseVideoPlayer,
  never
> &
  (new () => InstanceType<BaseVideoPlayer> &
    VideoPlayerHandle & {
      $props: { skin?: Skin }
    })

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
      title: String,
      media: {
        type: Object as PropType<VideoMediaComponent>,
        default: (): VideoMediaComponent => Video,
      },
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
