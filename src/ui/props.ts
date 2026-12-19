import type {
  PlayButtonElement,
  PopoverElement,
  ThumbnailElement,
  TimeSliderElement,
} from '@videojs/html'
import type { PropType } from 'vue'

/**
 * Boolean prop definition that preserves `undefined` when omitted so the custom element
 * can use its own default.
 */
export const optionalBoolean = {
  /**
   * Uses Vue Boolean casting for explicitly supplied attributes.
   */
  type: Boolean,
  /**
   * Keeps omission distinct from an explicit `false`.
   */
  default: undefined,
} as const
/**
 * Shared props for controls that expose a disabled state and accessible label.
 */
export const buttonProps = {
  /**
   * Disables interaction when true. Omit it to use the underlying element’s behavior.
   */
  disabled: optionalBoolean,
  /**
   * Accessible label override. Accepts plain text or a localized label object.
   */
  label: [String, Object] as PropType<PlayButtonElement['label']>,
}
/**
 * Shared interaction and layout options for the generic, time, and volume sliders.
 */
export const sliderProps = {
  ...buttonProps,
  /**
   * Increment for arrow-key changes, in the units of the underlying slider.
   */
  step: Number,
  /**
   * Increment for Page Up and Page Down, in the units of the underlying slider.
   */
  largeStep: Number,
  /**
   * Axis along which the slider moves.
   * @default 'horizontal'
   */
  orientation: String as PropType<TimeSliderElement['orientation']>,
  /**
   * Whether the thumb is centered on the track endpoints or kept within the track.
   * @default 'center'
   */
  thumbAlignment: String as PropType<TimeSliderElement['thumbAlignment']>,
}

/**
 * Shared open-state and positioning props for anchored UI.
 */
export const positionProps = {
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
   * Preferred side of the trigger on which the popup opens.
   * @default 'top'
   */
  side: String as PropType<PopoverElement['side']>,
  /**
   * Alignment along the chosen side of the trigger.
   * @default 'center'
   */
  align: String as PropType<PopoverElement['align']>,
  /**
   * Boundary used to keep the popup within its available area.
   * @default 'container'
   */
  boundary: [String, Object] as PropType<PopoverElement['boundary']>,
}
/**
 * Positioning and interaction props shared by media and volume popovers.
 */
export const popoverProps = {
  ...positionProps,
  /**
   * Marks the popup as modal for assistive technology.
   * @default false
   */
  modal: optionalBoolean,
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
   * Allows pointer hover to open the popup.
   * @default false
   */
  openOnHover: optionalBoolean,
  /**
   * Milliseconds to wait before opening on hover.
   * @default 300
   */
  delay: Number,
  /**
   * Milliseconds to wait before closing after the pointer leaves.
   * @default 0
   */
  closeDelay: Number,
}
/**
 * Open-state and Escape-key handling shared by media dialogs and context menus.
 */
export const dialogProps = {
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
   * Closes the popup when Escape is pressed.
   * @default true
   */
  closeOnEscape: optionalBoolean,
}
/**
 * Time and image-loading options shared by standalone and slider thumbnails.
 */
export const thumbnailProps = {
  /**
   * Position in seconds used to find a matching thumbnail.
   * @default 0 for standalone thumbnails
   */
  time: Number,
  /**
   * Pre-parsed thumbnail data. If omitted, the element can discover thumbnails from
   * media tracks.
   */
  thumbnails: Array as PropType<ThumbnailElement['thumbnails']>,
  /**
   * CORS mode used to request the thumbnail image.
   */
  crossOrigin: String as PropType<ThumbnailElement['crossOrigin']>,
  /**
   * Loading hint for the thumbnail image.
   */
  loading: String as PropType<ThumbnailElement['loading']>,
  /**
   * Fetch priority hint for the thumbnail image.
   */
  fetchPriority: String as PropType<ThumbnailElement['fetchPriority']>,
}
