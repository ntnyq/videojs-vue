import '../register/ui/volume-indicator'
import { createElementComponent } from './createElementComponent'

/**
 * Shows brief visual feedback for the predicted volume after an input action.
 *
 * The `closeDelay` prop defaults to 800 milliseconds.
 */
export const VolumeIndicator = /* @__PURE__ */ createElementComponent(
  'VolumeIndicator',
  'media-volume-indicator',
  { closeDelay: Number },
)
