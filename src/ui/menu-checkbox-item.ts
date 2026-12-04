import '../register/ui/menu-checkbox-item'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean } from './props'

/**
 * Provides a menu option with an independent checked state.
 *
 * The `checked` prop defaults to `false`.
 */
export const MediaMenuCheckboxItem = /* @__PURE__ */ createElementComponent(
  'MediaMenuCheckboxItem',
  'media-menu-checkbox-item',
  { checked: optionalBoolean, disabled: optionalBoolean },
)
