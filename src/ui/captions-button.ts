import '../register/ui/captions-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Toggles the selected captions or subtitles track.
 *
 * Set `menuFor` to a menu ID to open it when multiple caption tracks are
 * available.
 */
export const CaptionsButton = /* @__PURE__ */ createElementComponent(
  'CaptionsButton',
  'media-captions-button',
  { ...buttonProps, commandfor: String, menuFor: String },
)
