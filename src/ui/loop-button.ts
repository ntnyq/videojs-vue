import '../register/ui/loop-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Toggles looping for the associated media.
 */
export const LoopButton = /* @__PURE__ */ createElementComponent(
  'LoopButton',
  'media-loop-button',
  buttonProps,
)
