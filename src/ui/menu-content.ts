import '../register/ui/menu-content'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean } from './props'

/**
 * Renders the menu panel containing navigable items and groups.
 */
export const MediaMenuContent = /* @__PURE__ */ createElementComponent(
  'MediaMenuContent',
  'media-menu-content',
  {
    /**
     * Open state of this page when it is used as a submenu.
     * @default false
     */
    open: optionalBoolean,
    /**
     * Initial open state when the component manages its own state.
     * @default false
     */
    defaultOpen: optionalBoolean,
  },
)
