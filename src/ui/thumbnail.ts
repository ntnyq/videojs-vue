import '../register/ui/thumbnail'
import { createElementComponent } from './createElementComponent'
import { thumbnailProps } from './props'

/**
 * Displays the timed thumbnail for a position in the media.
 */
export const Thumbnail = /* @__PURE__ */ createElementComponent(
  'Thumbnail',
  'media-thumbnail',
  thumbnailProps,
)
