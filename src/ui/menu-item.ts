import '../register/ui/menu-item'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean } from './props'

/**
 * Provides an actionable item with the menu’s keyboard navigation.
 *
 * Set `commandfor` to a nested menu panel’s ID to open it on activation.
 */
export const MediaMenuItem = /* @__PURE__ */ createElementComponent(
  'MediaMenuItem',
  'media-menu-item',
  { disabled: optionalBoolean, commandfor: String },
)
