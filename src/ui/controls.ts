import '../register/ui/controls'
import type { ControlsElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'

/**
 * Provides the visibility state shared by the player controls, content, and backdrop.
 *
 * The `visibility` prop defaults to `auto`. Use `always` to keep controls
 * visible.
 */
export const MediaControls = /* @__PURE__ */ createElementComponent(
  'MediaControls',
  'media-controls',
  { visibility: String as PropType<ControlsElement['visibility']> },
)
