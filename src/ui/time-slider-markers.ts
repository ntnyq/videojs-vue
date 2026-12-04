import '../register/ui/time-slider-markers'
import type { TimeSliderMarkersElement } from '@videojs/html'
import type { PropType } from 'vue'
import { createElementComponent } from './createElementComponent'

export const TimeSliderMarkers = /* @__PURE__ */ createElementComponent(
  'TimeSliderMarkers',
  'media-time-slider-markers',
  {
    kind: String as PropType<TimeSliderMarkersElement['kind']>,
    label: String as PropType<TimeSliderMarkersElement['label']>,
    language: String as PropType<TimeSliderMarkersElement['language']>,
    filter: [Object, Function] as PropType<TimeSliderMarkersElement['filter']>,
  },
)
