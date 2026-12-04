import '../register/audio/player'
import { defineComponent, h, provide, withDirectives } from 'vue'
import type { PropType } from 'vue'
import type { MediaEventName } from '../media/events'
import { createOnDemandPlayerActions } from '../player/actions'
import { createOnDemandPlayerEmits } from '../player/events'
import { preservePlayerTree } from '../player/preservePlayerTree'
import { usePlayerRoot } from '../player/usePlayerRoot'
import { AUDIO_PLAYER_CONTEXT } from './context'
import type {
  AudioPlayerActions,
  AudioPlayerElement,
  AudioPlayerHandle,
  AudioPlayerStore,
} from './types'

/**
 * Media and lifecycle events plus volume, mute, and playback speed updates exposed by
 * the audio root.
 */
export const audioPlayerEmits = createOnDemandPlayerEmits<AudioPlayerHandle>()

/**
 * Hosts the upstream audio player and provides its handle to descendant controls and
 * composables.
 */
const component = defineComponent({
  name: 'AudioPlayerRoot',
  inheritAttrs: false,
  props: {
    /**
     * Content title passed to the player element as `content-title`.
     */
    title: String as PropType<string | undefined>,
    /**
     * Poster image URL passed to the player element.
     */
    poster: String as PropType<string | undefined>,
  },
  emits: audioPlayerEmits,
  setup(props, { attrs, slots, emit, expose }) {
    const emitMedia = emit as (name: MediaEventName, event: Event) => void
    const { element, handle } = usePlayerRoot<
      AudioPlayerStore,
      AudioPlayerElement,
      AudioPlayerActions
    >(createOnDemandPlayerActions, {
      onReady: () => emit('ready', handle),
      onMediaEvent: emitMedia,
      onVolume: volume => emit('update:volume', volume),
      onMuted: muted => emit('update:muted', muted),
      onPlaybackRate: rate => emit('update:playbackRate', rate),
    })

    provide(AUDIO_PLAYER_CONTEXT, handle)
    expose(handle)

    return () =>
      withDirectives(
        h(
          'audio-player',
          {
            ...attrs,
            ref: element,
            'content-title': props.title,
            poster: props.poster,
          },
          slots['default']?.(),
        ),
        [[preservePlayerTree]],
      )
  },
})

/**
 * Vue component ref exposes the player handle alongside the standard instance.
 */
export const AudioPlayerRoot = component as typeof component &
  (new () => InstanceType<typeof component> & AudioPlayerHandle)
