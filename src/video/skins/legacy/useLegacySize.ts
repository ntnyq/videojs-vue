import {
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  shallowRef,
} from 'vue'
import type { ShallowRef } from 'vue'

/**
 * Width in CSS pixels at which the legacy controls switch to their large layout.
 */
const SMALL_PLAYER_WIDTH = 480

/**
 * Observes the visible player width, including when it is embedded in a narrow
 * container.
 * @param element - Ref to the player surface measured after activation.
 * @returns A layout ref that starts at `small` and updates when the surface resizes.
 *
 * @example
 *
 * ```typescript
 * import { h, shallowRef } from 'vue'
 *
 * const surface = shallowRef<HTMLElement | null>(null)
 * const size = useLegacySize(surface)
 * return () => h('div', { ref: surface, 'data-size': size.value })
 * // data-size becomes 'large' at 480 CSS pixels.
 * ```
 */
export function useLegacySize(element: ShallowRef<HTMLElement | null>) {
  const size = shallowRef<'small' | 'large'>('small')
  let observer: ResizeObserver | undefined

  function stop() {
    observer?.disconnect()
    observer = undefined
  }

  function start() {
    stop()

    if (!element.value || typeof ResizeObserver === 'undefined') {
      return
    }

    observer = new ResizeObserver(entries => {
      const [entry] = entries

      if (entry) {
        size.value =
          entry.contentRect.width < SMALL_PLAYER_WIDTH ? 'small' : 'large'
      }
    })
    observer.observe(element.value)
  }

  onMounted(start)
  onActivated(start)
  onDeactivated(stop)
  onBeforeUnmount(stop)

  return size
}
