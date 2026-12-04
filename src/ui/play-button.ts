import '../register/ui/play-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Toggles playback and pause for the associated media.
 */
export const PlayButton = /* @__PURE__ */ createElementComponent(
  'PlayButton',
  'media-play-button',
  buttonProps,
)
