import '../register/ui/context-menu'
import { createElementComponent } from './createElementComponent'
import { dialogProps, optionalBoolean } from './props'

/**
 * Opens a menu at the pointer when the user right-clicks the player.
 */
export const MediaContextMenu = /* @__PURE__ */ createElementComponent(
  'MediaContextMenu',
  'media-context-menu',
  {
    ...dialogProps,
    /**
     * Leaves the browser context menu available when true.
     */
    disabled: optionalBoolean,
    /**
     * Closes the menu when the user clicks outside it.
     * @default true
     */
    closeOnOutsideClick: optionalBoolean,
  },
)
