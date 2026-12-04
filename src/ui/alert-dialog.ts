import '../register/ui/alert-dialog'
import { createElementComponent } from './createElementComponent'
import { dialogProps } from './props'

/**
 * Provides an alert dialog for a message that requires the viewer’s attention.
 */
export const AlertDialog = /* @__PURE__ */ createElementComponent(
  'AlertDialog',
  'media-alert-dialog',
  dialogProps,
)
