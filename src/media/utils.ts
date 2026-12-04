import type { PlayerMedia } from './types'

/**
 * Encoding options for capturing a frame from a native video element.
 */
export interface VideoFrameOptions {
  /**
   * Requested image format. The browser falls back to PNG if the requested format is
   * unsupported.
   * @default 'image/png'
   */
  type?: 'image/png' | 'image/jpeg' | 'image/webp'
  /**
   * JPEG or WebP quality from 0 to 1. The browser chooses the quality when omitted and
   * ignores it for PNG.
   */
  quality?: number
}

/**
 * Captures the current native video frame at its intrinsic resolution without seeking
 * or pausing.
 * The image contains only video pixels. Browser drawing and encoding errors are
 * preserved.
 * @param media - The active native video element with a decoded frame.
 * @param options - Output format and compression quality.
 * @returns The encoded image Blob. Its `type` reports the actual format.
 * @throws If the media is not a native video element, no frame is available, quality is invalid, or the canvas cannot be drawn or encoded.
 *
 * @example
 *
 * ```typescript
 * import { captureVideoFrame } from 'videojs-vue/media/utils'
 *
 * const video = document.querySelector('video')
 * if (video && video.readyState >= video.HAVE_CURRENT_DATA) {
 *   const frame = await captureVideoFrame(video)
 *   console.log(frame.type) // 'image/png'
 * }
 * ```
 */
export async function captureVideoFrame(
  media: PlayerMedia | null | undefined,
  options: VideoFrameOptions = {},
): Promise<Blob> {
  const VideoElement = media?.ownerDocument.defaultView?.HTMLVideoElement

  if (!VideoElement || !(media instanceof VideoElement)) {
    throw new TypeError(
      '[videojs-vue] Frame capture requires a native video element.',
    )
  }

  // HAVE_CURRENT_DATA (2) is the first state with a frame at the current position.
  if (media.readyState < 2 || media.videoWidth <= 0 || media.videoHeight <= 0) {
    throw new Error('[videojs-vue] No video frame is available yet.')
  }

  const { quality, type = 'image/png' } = options

  if (
    quality !== undefined &&
    (!Number.isFinite(quality) || quality < 0 || quality > 1)
  ) {
    throw new RangeError('[videojs-vue] Image quality must be between 0 and 1.')
  }

  const canvas = media.ownerDocument.createElement('canvas')

  canvas.width = media.videoWidth
  canvas.height = media.videoHeight
  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('[videojs-vue] Canvas 2D rendering is unavailable.')
  }

  context.drawImage(media, 0, 0, canvas.width, canvas.height)

  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      blob => {
        if (blob) {
          resolve(blob)
        } else {
          reject(new Error('[videojs-vue] Video frame encoding failed.'))
        }
      },
      type,
      quality,
    )
  })
}

/**
 * Time in milliseconds to give the browser, including Safari, to consume a
 * generated object URL after a download click.
 */
const DOWNLOAD_URL_LIFETIME = 60_000

/**
 * Requests a browser download from a user interaction. URL strings are linked
 * directly, so cross-origin URLs may open in a new tab unless the server
 * serves them as attachments. Pass a Blob when CORS allows fetching the file
 * and the suggested filename matters. Completion is handled by the browser.
 * @param source - An HTTP, HTTPS, or Blob URL, or the bytes to download as a Blob.
 * @param filename - Suggested nonempty filename, including its extension.
 * @throws If there is no browser document, the filename is empty, or the URL is invalid or unsupported.
 *
 * @example
 *
 * ```typescript
 * import { downloadMedia } from 'videojs-vue/media/utils'
 *
 * const button = document.querySelector<HTMLButtonElement>('#download')
 * button?.addEventListener('click', () => {
 *   const report = new Blob(['Playback complete'], { type: 'text/plain' })
 *   downloadMedia(report, 'playback.txt') // Requests a download from the click handler.
 * })
 * ```
 */
export function downloadMedia(source: string | Blob, filename: string): void {
  if (typeof document === 'undefined') {
    throw new TypeError('[videojs-vue] Downloads require a browser document.')
  }

  if (!filename.trim()) {
    throw new TypeError('[videojs-vue] A download filename is required.')
  }

  const anchor = document.createElement('a')
  let objectUrl: string | undefined

  if (typeof source === 'string') {
    if (!source.trim()) {
      throw new TypeError('[videojs-vue] A download URL is required.')
    }

    const url = new URL(source, document.baseURI)

    if (!['http:', 'https:', 'blob:'].includes(url.protocol)) {
      throw new TypeError('[videojs-vue] Unsupported download URL protocol.')
    }

    anchor.href = url.href
  } else {
    objectUrl = URL.createObjectURL(source)
    anchor.href = objectUrl
  }

  anchor.download = filename
  anchor.target = '_blank'
  anchor.rel = 'noopener noreferrer'

  try {
    document.body.append(anchor)
    anchor.click()
  } finally {
    anchor.remove()

    if (objectUrl) {
      const url = objectUrl

      setTimeout(() => URL.revokeObjectURL(url), DOWNLOAD_URL_LIFETIME)
    }
  }
}
