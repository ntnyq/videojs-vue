import '../register/ui/tooltip-group'
import { createElementComponent } from './createElementComponent'

/**
 * Coordinates hover timing across multiple tooltips.
 *
 * Use `delay` and `closeDelay` to set shared opening and closing delays in
 * milliseconds. `timeout` is the interval after closing during which another
 * tooltip opens immediately.
 */
export const TooltipGroup = /* @__PURE__ */ createElementComponent(
  'TooltipGroup',
  'media-tooltip-group',
  { delay: Number, closeDelay: Number, timeout: Number },
)
