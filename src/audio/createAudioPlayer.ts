import { defineComponent, h, shallowRef } from 'vue'
import type { Component, PropType } from 'vue'
import { MEDIA_EVENTS } from '../media/events'
import type { MediaEventName } from '../media/events'
import { commonMediaProps } from '../media/props'
import { createOnDemandPlayerActions } from '../player/actions'
import { Audio } from './Audio'
import { AudioPlayerRoot, audioPlayerEmits } from './AudioPlayerRoot'
import type { AudioPlayerHandle } from './types'

/**
 * Supported media components share the Audio props, events and context contract.
 */
export type AudioMediaComponent = typeof Audio

/**
 * Skin names supported by the audio player factory.
 */
type AudioSkin = 'default' | 'neutral'

/**
 * Inferred Vue component type before augmenting its instance with the audio handle.
 */
type BaseAudioPlayer = ReturnType<typeof createBaseAudioPlayer>

/**
 * Retains Vue's component options while exposing the player handle and bound skins on
 * the instance.
 */
export type PlayerComponent<Skin extends AudioSkin> = Omit<
  BaseAudioPlayer,
  never
> &
  (new () => InstanceType<BaseAudioPlayer> &
    AudioPlayerHandle & {
      $props: { skin?: Skin }
    })

/**
 * Creates the audio player component exposed by a preset entry point.
 * @template Skin - Skin names provided by this entry point.
 * @param componentName - Vue component name used for diagnostics and devtools.
 * @param skins - Components indexed by their supported skin names.
 * @param initialSkin - Skin selected by default and used for unknown runtime values.
 * @returns A component whose `skin` prop is typed to the supplied skins.
 *
 * @example
 *
 * ```typescript
 * import { DefaultAudioSkin } from 'videojs-vue/audio/skins/default'
 *
 * const Player = createAudioPlayer('DefaultAudioPlayer', { default: DefaultAudioSkin }, 'default')
 * // Player accepts 'default' as its skin and exposes the playback handle through its ref.
 * ```
 */
export function createAudioPlayer<Skin extends AudioSkin>(
  componentName: string,
  skins: Record<Skin, Component>,
  initialSkin: NoInfer<Skin>,
): PlayerComponent<Skin> {
  const component: Omit<BaseAudioPlayer, never> = createBaseAudioPlayer(
    componentName,
    skins,
    initialSkin,
  )

  return component as PlayerComponent<Skin>
}

/**
 * Builds the Vue component that composes the audio root, selected skin, and media
 * component.
 * @template Skin - Skin names provided by this entry point.
 * @param componentName - Vue component name used for diagnostics and devtools.
 * @param skins - Components indexed by their supported skin names.
 * @param initialSkin - Skin selected by default and used for unknown runtime values.
 * @returns The component with runtime prop and event forwarding.
 */
function createBaseAudioPlayer<Skin extends AudioSkin>(
  componentName: string,
  skins: Record<Skin, Component>,
  initialSkin: NoInfer<Skin>,
) {
  return defineComponent({
    name: componentName,
    inheritAttrs: false,
    props: {
      ...commonMediaProps,
      /**
       * Title forwarded to the player root for display by the skin.
       */
      title: String,
      /**
       * Poster image URL supplied to the player root.
       */
      poster: String,
      /**
       * Media component rendered inside the skin. The component must accept this
       * player’s media props and forward its events.
       * @default Audio
       */
      media: {
        type: Object as PropType<AudioMediaComponent>,
        default: (): AudioMediaComponent => Audio,
      },
      /**
       * Name of a skin included by this entry point. The factory’s initial skin is used
       * when omitted.
       */
      skin: {
        type: String as PropType<AudioSkin>,
        default: initialSkin as AudioSkin,
      },
    },
    emits: audioPlayerEmits,
    setup(props, { attrs, slots, emit, expose }) {
      const root = shallowRef<AudioPlayerHandle | null>(null)

      const handle: AudioPlayerHandle = {
        get element() {
          return root.value?.element ?? null
        },
        get store() {
          return root.value?.store ?? null
        },
        get media() {
          return root.value?.media ?? null
        },
        ...createOnDemandPlayerActions(() => root.value?.store ?? null),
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
          AudioPlayerRoot,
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
                default: () =>
                  h(
                    props.media,
                    {
                      src: props.src,
                      autoplay: props.autoplay,
                      loop: props.loop,
                      preload: props.preload,
                      crossorigin: props.crossorigin,
                      tracks: props.tracks,
                      volume: props.volume,
                      muted: props.muted,
                      playbackRate: props.playbackRate,
                    },
                    { default: slots['default'] },
                  ),
              }),
          },
        )
    },
  })
}
