import '../register/ui/cast-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Controls Google Cast sessions for supported media.
 */
export const CastButton = /* @__PURE__ */ createElementComponent(
  'CastButton',
  'media-cast-button',
  buttonProps,
)
