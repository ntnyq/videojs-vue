import '../register/ui/seek-indicator'
import { createElementComponent } from './createElementComponent'

/**
 * Shows brief feedback for seek input actions.
 *
 * The `closeDelay` prop defaults to 800 milliseconds.
 */
export const SeekIndicator = /* @__PURE__ */ createElementComponent(
  'SeekIndicator',
  'media-seek-indicator',
  { closeDelay: Number },
)
