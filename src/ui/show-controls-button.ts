import '../register/ui/show-controls-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Toggles the visibility of player controls.
 */
export const ShowControlsButton = /* @__PURE__ */ createElementComponent(
  'ShowControlsButton',
  'media-show-controls-button',
  buttonProps,
)
