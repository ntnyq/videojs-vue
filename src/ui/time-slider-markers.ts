import '../register/ui/time-slider-markers'
import type { TimeSliderMarkersElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'

/**
 * Renders marker cues along the time slider.
 */
export const TimeSliderMarkers = /* @__PURE__ */ createElementComponent(
  'TimeSliderMarkers',
  'media-time-slider-markers',
  {
    /**
     * Text track kind used to find timed markers.
     */
    kind: String as PropType<TimeSliderMarkersElement['kind']>,
    /**
     * Restricts marker cues to tracks with this label.
     */
    label: String as PropType<TimeSliderMarkersElement['label']>,
    /**
     * Restricts marker cues to tracks with this language.
     */
    language: String as PropType<TimeSliderMarkersElement['language']>,
    /**
     * Track filter that overrides the kind, label, and language props.
     */
    filter: [Object, Function] as PropType<TimeSliderMarkersElement['filter']>,
  },
)
