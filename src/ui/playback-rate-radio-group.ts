import '../register/ui/playback-rate-radio-group'
import type { PlaybackRateRadioGroupElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean } from './props'

/**
 * Renders the available playback speeds as mutually exclusive choices.
 */
export const PlaybackRateRadioGroup = /* @__PURE__ */ createElementComponent(
  'PlaybackRateRadioGroup',
  'media-playback-rate-radio-group',
  {
    /**
     * Disables interaction when true. Omit it to use the underlying element’s behavior.
     */
    disabled: optionalBoolean,
    /**
     * Formats the label for a playback speed multiplier.
     */
    formatRate: Function as PropType<
      PlaybackRateRadioGroupElement['formatRate']
    >,
  },
)
