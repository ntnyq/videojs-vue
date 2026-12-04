/**
 * Media events forwarded by the media components and player roots.
 */
export const MEDIA_EVENTS = [
  'abort',
  'canplay',
  'canplaythrough',
  'durationchange',
  'emptied',
  'ended',
  'error',
  'loadeddata',
  'loadedmetadata',
  'loadstart',
  'pause',
  'play',
  'playing',
  'progress',
  'ratechange',
  'seeked',
  'seeking',
  'stalled',
  'suspend',
  'timeupdate',
  'volumechange',
  'waiting',
  'enterpictureinpicture',
  'leavepictureinpicture',
] as const
/**
 * Name of a media event forwarded through the Vue wrappers.
 */
export type MediaEventName = (typeof MEDIA_EVENTS)[number]
/**
 * Vue emit declarations that preserve the original DOM `Event` payload for each media
 * event.
 */
export const mediaEmits = Object.fromEntries(
  MEDIA_EVENTS.map(name => [name, (_event: Event) => true]),
) as Record<MediaEventName, (event: Event) => boolean>
