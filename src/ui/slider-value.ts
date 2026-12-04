import '../register/ui/slider-value'
import type { SliderValueElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'

/**
 * Displays the current or previewed slider value.
 *
 * The `type` prop defaults to `current`. Use `pointer` for the previewed value.
 */
export const SliderValue = /* @__PURE__ */ createElementComponent(
  'SliderValue',
  'media-slider-value',
  { type: String as PropType<SliderValueElement['type']> },
)
