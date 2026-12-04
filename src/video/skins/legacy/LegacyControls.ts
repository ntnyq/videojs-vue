import {
  captionsOffIcon,
  captionsOnIcon,
  fullscreenEnterIcon,
  fullscreenExitIcon,
  pauseIcon,
  pipEnterIcon,
  pipExitIcon,
  playIcon,
  volumeHighIcon,
  volumeLowIcon,
  volumeOffIcon,
} from '@videojs/html/icons/default'
import { computed, defineComponent, h } from 'vue'
import { CaptionsButton } from '../../../ui/captions-button'
import { MediaControls } from '../../../ui/controls'
import { MediaControlsContent } from '../../../ui/controls-content'
import { FullscreenButton } from '../../../ui/fullscreen-button'
import { Hotkey } from '../../../ui/hotkey'
import { MuteButton } from '../../../ui/mute-button'
import { PiPButton } from '../../../ui/pip-button'
import { PlayButton } from '../../../ui/play-button'
import { SliderBuffer } from '../../../ui/slider-buffer'
import { SliderFill } from '../../../ui/slider-fill'
import { SliderThumb } from '../../../ui/slider-thumb'
import { SliderTrack } from '../../../ui/slider-track'
import { StatusAnnouncer } from '../../../ui/status-announcer'
import { Time } from '../../../ui/time'
import { TimeGroup } from '../../../ui/time-group'
import { TimeSeparator } from '../../../ui/time-separator'
import { TimeSlider } from '../../../ui/time-slider'
import { VolumeSlider } from '../../../ui/volume-slider'
import { useVideoPlayerActions } from '../../useVideoPlayerActions'
import { useVideoPlayerState } from '../../useVideoPlayerState'

/**
 * Normalized volume below which the legacy skin shows the low-volume icon.
 */
const LOW_VOLUME_THRESHOLD = 0.5

/**
 * Wraps a trusted upstream SVG icon for a control that supplies its own accessible
 * name.
 * @param svg - Static SVG markup from the upstream icon set.
 * @returns A decorative icon hidden from assistive technology.
 */
function renderIcon(svg: string) {
  return h('span', {
    class: 'vjs-legacy__icon',
    'aria-hidden': 'true',
    // Only static SVG strings from @videojs/html/icons/default reach this helper.
    innerHTML: svg,
  })
}

/**
 * Builds the shared slider structure for the legacy controls.
 * @param buffer - Include a buffered-range indicator for the time slider. Defaults to `false`.
 * @returns Track, optional buffer, fill, and thumb nodes in render order.
 */
function sliderParts(buffer = false) {
  return [
    h(SliderTrack),
    buffer ? h(SliderBuffer) : null,
    h(SliderFill),
    h(SliderThumb),
  ]
}

/**
 * Pairs upstream accessible controls with a native playback-speed select to avoid
 * popover dependencies in the legacy skin.
 */
export const LegacyControls = defineComponent({
  name: 'LegacyControls',
  setup() {
    const paused = useVideoPlayerState(state => state.paused)
    const muted = useVideoPlayerState(state => state.muted)
    const volume = useVideoPlayerState(state => state.volume)
    const fullscreen = useVideoPlayerState(state => state.isFullscreen)
    const pip = useVideoPlayerState(state => state.isPictureInPicture)
    const subtitles = useVideoPlayerState(state => state.subtitlesShowing)
    const volumeIcon = computed(() => {
      if (muted.value || volume.value === 0) {
        return volumeOffIcon
      }

      return (volume.value ?? 1) < LOW_VOLUME_THRESHOLD
        ? volumeLowIcon
        : volumeHighIcon
    })
    const rate = useVideoPlayerState(state => state.playbackRate)
    const rates = useVideoPlayerState(state => state.playbackRates)
    const options = computed(() => {
      // Keep the native select in sync when an external action sets a custom rate.
      const values = [...new Set([...(rates.value ?? [1]), rate.value ?? 1])]

      // oxlint-disable-next-line unicorn/no-array-sort -- Chrome 90 has no toSorted; this array is newly allocated.
      return values.sort((a, b) => a - b)
    })
    const actions = useVideoPlayerActions()

    function changeRate(event: Event) {
      if (event.target instanceof HTMLSelectElement) {
        actions.setPlaybackRate(Number(event.target.value))
      }
    }

    return () => [
      h(Hotkey, { keys: 'Space', action: 'togglePaused' }),
      h(Hotkey, { keys: 'k', action: 'togglePaused' }),
      // Legacy arrow-key shortcuts seek in ten-second steps.
      h(Hotkey, { keys: 'ArrowRight', action: 'seekStep', value: 10 }),
      h(Hotkey, { keys: 'ArrowLeft', action: 'seekStep', value: -10 }),
      h(StatusAnnouncer, { class: 'vjs-legacy__sr-only' }),
      h(
        MediaControls,
        { visibility: 'always' },
        {
          default: () =>
            h(
              MediaControlsContent,
              { class: 'vjs-legacy__controls' },
              {
                default: () => [
                  h(
                    TimeSlider,
                    { class: 'vjs-legacy__slider' },
                    { default: () => sliderParts(true) },
                  ),
                  h('div', { class: 'vjs-legacy__row' }, [
                    h(
                      PlayButton,
                      { class: 'vjs-legacy__button' },
                      {
                        default: () =>
                          renderIcon(
                            paused.value === false ? pauseIcon : playIcon,
                          ),
                      },
                    ),
                    h(
                      TimeGroup,
                      { style: { display: 'contents' } },
                      {
                        default: () => [
                          h(Time, { type: 'current' }),
                          h(TimeSeparator, null, { default: () => '/' }),
                          h(Time, { type: 'duration' }),
                        ],
                      },
                    ),
                    h('span', { class: 'vjs-legacy__spacer' }),
                    h(
                      MuteButton,
                      { class: 'vjs-legacy__button' },
                      { default: () => renderIcon(volumeIcon.value) },
                    ),
                    h(
                      VolumeSlider,
                      { class: 'vjs-legacy__slider vjs-legacy__volume' },
                      { default: () => sliderParts() },
                    ),
                    h(
                      'select',
                      {
                        class: 'vjs-legacy__rate',
                        'aria-label': 'Playback speed',
                        disabled: rate.value === undefined,
                        value: rate.value ?? 1,
                        onChange: changeRate,
                      },
                      options.value.map(value =>
                        h('option', { value }, `${value}×`),
                      ),
                    ),
                    h(
                      CaptionsButton,
                      { class: 'vjs-legacy__button' },
                      {
                        default: () =>
                          renderIcon(
                            subtitles.value ? captionsOnIcon : captionsOffIcon,
                          ),
                      },
                    ),
                    h(
                      PiPButton,
                      { class: 'vjs-legacy__button vjs-legacy__pip' },
                      {
                        default: () =>
                          renderIcon(pip.value ? pipExitIcon : pipEnterIcon),
                      },
                    ),
                    h(
                      FullscreenButton,
                      { class: 'vjs-legacy__button' },
                      {
                        default: () =>
                          renderIcon(
                            fullscreen.value
                              ? fullscreenExitIcon
                              : fullscreenEnterIcon,
                          ),
                      },
                    ),
                  ]),
                ],
              },
            ),
        },
      ),
    ]
  },
})
