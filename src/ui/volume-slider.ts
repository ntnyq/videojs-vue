import '../register/ui/volume-slider'
import { createElementComponent } from './createElementComponent'
import { sliderProps } from './props'

/**
 * Adjusts the associated player’s audio volume.
 *
 * The `wheelStep` prop defaults to 5 percentage points per wheel step.
 */
export const VolumeSlider = /* @__PURE__ */ createElementComponent(
  'VolumeSlider',
  'media-volume-slider',
  { ...sliderProps, wheelStep: Number },
)
