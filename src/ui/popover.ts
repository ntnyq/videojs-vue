import '../register/ui/popover'
import { createElementComponent } from './createElementComponent'
import { popoverProps } from './props'

/**
 * Provides a floating popup anchored to a trigger.
 */
export const MediaPopover = /* @__PURE__ */ createElementComponent(
  'MediaPopover',
  'media-popover',
  popoverProps,
)
