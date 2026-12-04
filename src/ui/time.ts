import '../register/ui/time'
import type { TimeElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean } from './props'

/**
 * Displays the current time, duration, or remaining playback time.
 */
export const Time = /* @__PURE__ */ createElementComponent(
  'Time',
  'media-time',
  {
    /**
     * Selects current time, duration, or remaining time.
     * @default 'current'
     */
    type: String as PropType<TimeElement['type']>,
    /**
     * Allows the viewer to toggle between current and remaining time.
     * @default false
     */
    toggle: optionalBoolean,
    /**
     * Prefix shown before negative remaining time.
     * @default '-'
     */
    negativeSign: String,
    /**
     * Accessible label for the time display.
     */
    label: String,
  },
)
