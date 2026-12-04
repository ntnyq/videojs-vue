import '../register/ui/quality-radio-group'
import type { QualityRadioGroupElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Renders choices for available video renditions and automatic quality selection.
 */
export const QualityRadioGroup = /* @__PURE__ */ createElementComponent(
  'QualityRadioGroup',
  'media-quality-radio-group',
  {
    ...buttonProps,
    /**
     * Formats the display label for a video rendition.
     */
    formatRendition: Function as PropType<
      QualityRadioGroupElement['formatRendition']
    >,
  },
)
