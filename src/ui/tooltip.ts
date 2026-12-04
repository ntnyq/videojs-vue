import '../register/ui/tooltip'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean, positionProps } from './props'

/**
 * Provides a description anchored to a hovered or focused control.
 */
export const Tooltip = /* @__PURE__ */ createElementComponent(
  'Tooltip',
  'media-tooltip',
  {
    ...positionProps,
    /**
     * Hover delay in milliseconds before opening.
     * @default 600
     */
    delay: Number,
    /**
     * Delay in milliseconds before closing when the pointer leaves.
     * @default 0
     */
    closeDelay: Number,
    /**
     * Allows the tooltip to close when the pointer leaves the trigger and enters the
     * popup.
     * @default true
     */
    disableHoverablePopup: optionalBoolean,
    /**
     * Prevents the tooltip from opening.
     * @default false
     */
    disabled: optionalBoolean,
    /**
     * Keeps the tooltip open when another popup opens from the same trigger.
     * @default false
     */
    sticky: optionalBoolean,
    /**
     * Identifies the element that anchors and triggers the tooltip.
     */
    trigger: String,
  },
)
