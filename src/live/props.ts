import type { ExtractPropTypes } from 'vue'
import { videoMediaProps } from '../media/props'

/**
 * Video media props with playback speed excluded from the live player contract.
 */
const { playbackRate: _playbackRate, ...props } = videoMediaProps

/**
 * Shared video settings supported by the live preset.
 */
export const liveVideoMediaProps = props
/**
 * Resolved Vue media props for live video, including Vue defaults.
 */
export type LiveVideoMediaProps = ExtractPropTypes<typeof liveVideoMediaProps>
