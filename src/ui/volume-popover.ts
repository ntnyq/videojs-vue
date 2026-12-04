import '../register/ui/volume-popover'
import { createElementComponent } from './createElementComponent'
import { popoverProps } from './props'

/**
 * Places volume controls in a popup anchored to a trigger.
 */
export const VolumePopover = /* @__PURE__ */ createElementComponent(
  'VolumePopover',
  'media-volume-popover',
  popoverProps,
)
