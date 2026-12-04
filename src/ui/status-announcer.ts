import '../register/ui/status-announcer'
import { createElementComponent } from './createElementComponent'

/**
 * Announces changes in playback and the results of input actions to assistive
 * technology.
 */
export const StatusAnnouncer = /* @__PURE__ */ createElementComponent(
  'StatusAnnouncer',
  'media-status-announcer',
  {},
)
