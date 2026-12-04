import '../register/ui/menu-radio-item'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean } from './props'

/**
 * Provides one selectable value in a menu radio group.
 *
 * The `value` prop is the item’s selection key.
 */
export const MediaMenuRadioItem = /* @__PURE__ */ createElementComponent(
  'MediaMenuRadioItem',
  'media-menu-radio-item',
  { value: String, disabled: optionalBoolean },
)
