import '../register/ui/dialog'
import { createElementComponent } from './createElementComponent'
import { dialogProps } from './props'

/**
 * Manages open state and accessibility relationships for dialog parts.
 */
export const MediaDialog = /* @__PURE__ */ createElementComponent(
  'MediaDialog',
  'media-dialog',
  dialogProps,
)
