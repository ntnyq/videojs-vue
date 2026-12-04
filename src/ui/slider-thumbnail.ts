import '../register/ui/slider-thumbnail'
import { createElementComponent } from './createElementComponent'
import { thumbnailProps } from './props'

/**
 * Displays the thumbnail for the time previewed by the enclosing slider.
 */
export const SliderThumbnail = /* @__PURE__ */ createElementComponent(
  'SliderThumbnail',
  'media-slider-thumbnail',
  thumbnailProps,
)
