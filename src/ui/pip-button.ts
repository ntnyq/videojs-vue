import '../register/ui/pip-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Toggles picture-in-picture for the associated video.
 */
export const PiPButton = /* @__PURE__ */ createElementComponent(
  'PiPButton',
  'media-pip-button',
  buttonProps,
)
