import '../register/ui/menu-item-indicator'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean } from './props'

/**
 * Marks the selected radio or checked checkbox item within a menu.
 *
 * Set `checked` to display the indicator or `forceMount` to keep it mounted
 * during exit animations. Both default to `false`.
 */
export const MediaMenuItemIndicator = /* @__PURE__ */ createElementComponent(
  'MediaMenuItemIndicator',
  'media-menu-item-indicator',
  { checked: optionalBoolean, forceMount: optionalBoolean },
)
