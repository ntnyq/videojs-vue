import '../register/ui/menu-radio-group'
import { createElementComponent } from './createElementComponent'

/**
 * Groups menu items that share a single selected value.
 *
 * The `value` prop identifies the currently selected item.
 */
export const MediaMenuRadioGroup = /* @__PURE__ */ createElementComponent(
  'MediaMenuRadioGroup',
  'media-menu-radio-group',
  { value: String },
)
