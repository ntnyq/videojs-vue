import '../register/ui/mute-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Toggles audio mute for the associated player.
 */
export const MuteButton = /* @__PURE__ */ createElementComponent(
  'MuteButton',
  'media-mute-button',
  buttonProps,
)
