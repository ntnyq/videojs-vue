import '../register/ui/time-slider'
import { createElementComponent } from './createElementComponent'
import { optionalBoolean, sliderProps } from './props'

/**
 * Controls the playback position and supplies time data to its slider parts.
 *
 * Drag updates are throttled by `changeThrottle`, which defaults to 100
 * milliseconds. Set `pauseOnDrag` to pause while dragging and resume on release
 * if playback was active.
 */
export const TimeSlider = /* @__PURE__ */ createElementComponent(
  'TimeSlider',
  'media-time-slider',
  { ...sliderProps, pauseOnDrag: optionalBoolean, changeThrottle: Number },
)
