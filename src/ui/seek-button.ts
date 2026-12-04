import '../register/ui/seek-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Seeks forward or backward by a fixed number of seconds.
 *
 * The `seconds` prop defaults to 30. Negative values seek backward.
 */
export const SeekButton = /* @__PURE__ */ createElementComponent(
  'SeekButton',
  'media-seek-button',
  { ...buttonProps, seconds: Number },
)
