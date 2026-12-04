import '../register/ui/menu'
import type { MenuElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean } from './props'

/**
 * Manages menu state and popup positioning, including nested submenus.
 */
export const MediaMenu = /* @__PURE__ */ createElementComponent(
  'MediaMenu',
  'media-menu',
  {
    /**
     * Controlled open state. When set, the caller handles updates to the state.
     */
    open: optionalBoolean,
    /**
     * Initial open state when the component manages its own state.
     * @default false
     */
    defaultOpen: optionalBoolean,
    /**
     * Preferred side of the trigger for a root menu.
     * @default 'bottom'
     */
    side: String as PropType<MenuElement['side']>,
    /**
     * Alignment along the trigger edge for a root menu.
     * @default 'start'
     */
    align: String as PropType<MenuElement['align']>,
    /**
     * Closes the popup when Escape is pressed.
     * @default true
     */
    closeOnEscape: optionalBoolean,
    /**
     * Closes the popup when clicking outside the trigger and panel.
     * @default true
     */
    closeOnOutsideClick: optionalBoolean,
    /**
     * Positioning boundary for the root menu popup.
     * @default 'container'
     */
    boundary: [String, Object] as PropType<MenuElement['boundary']>,
  },
)
