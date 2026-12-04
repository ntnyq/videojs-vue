import '../register/ui/slider-preview'
import type { SliderPreviewElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'

/**
 * Positions preview content over the slider’s current pointer or thumb position.
 *
 * The `overflow` prop defaults to `clamp`. Use `visible` to let the preview
 * extend beyond the slider.
 */
export const SliderPreview = /* @__PURE__ */ createElementComponent(
  'SliderPreview',
  'media-slider-preview',
  { overflow: String as PropType<SliderPreviewElement['overflow']> },
)
