import '../register/ui/audio-track-radio-group'
import type { AudioTrackRadioGroupElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Renders choices for the available audio tracks and selects the active track.
 */
export const AudioTrackRadioGroup = /* @__PURE__ */ createElementComponent(
  'AudioTrackRadioGroup',
  'media-audio-track-radio-group',
  {
    ...buttonProps,
    /**
     * Formats the display label for an audio track.
     */
    formatTrack: Function as PropType<
      AudioTrackRadioGroupElement['formatTrack']
    >,
  },
)
