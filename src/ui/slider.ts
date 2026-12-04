import '../register/ui/slider'
import { createElementComponent } from './createElementComponent'
import { sliderProps } from './props'

/**
 * Provides a generic accessible range input for a custom control.
 *
 * The `min`, `max`, and `value` props default to 0, 100, and 0 respectively.
 */
export const MediaSlider = /* @__PURE__ */ createElementComponent(
  'MediaSlider',
  'media-slider',
  { ...sliderProps, value: Number, min: Number, max: Number },
)
