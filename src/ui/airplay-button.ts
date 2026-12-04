import '../register/ui/airplay-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Opens the AirPlay device picker when the media supports remote playback.
 */
export const AirPlayButton = /* @__PURE__ */ createElementComponent(
  'AirPlayButton',
  'media-airplay-button',
  buttonProps,
)
