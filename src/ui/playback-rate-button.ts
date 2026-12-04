import '../register/ui/playback-rate-button'
import { createElementComponent } from './createElementComponent'
import { buttonProps } from './props'

/**
 * Cycles through playback speeds or opens a linked playback-rate menu.
 */
export const PlaybackRateButton = /* @__PURE__ */ createElementComponent(
  'PlaybackRateButton',
  'media-playback-rate-button',
  {
    ...buttonProps,
    /**
     * ID of the playback-rate menu to open in place of cycling speeds.
     */
    commandfor: String,
  },
)
