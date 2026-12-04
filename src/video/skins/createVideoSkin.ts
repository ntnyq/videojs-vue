import { defineComponent, h, mergeProps, withDirectives } from 'vue'
import { preservePlayerTree } from '../../player/preservePlayerTree'
import { withSlot } from '../../player/withSlot'

/**
 * Wraps a registered video skin element with Vue slot forwarding and lifecycle
 * handling.
 * @param name - Vue component name.
 * @param tag - Tag name of the upstream skin custom element.
 * @returns A Vue component that forwards attributes and assigns native slots.
 *
 * @example
 *
 * ```typescript
 * import 'videojs-vue/video/skins/default'
 *
 * const Skin = createVideoSkin('CustomVideoSkin', 'video-skin')
 * // The poster slot is passed through to the upstream skin.
 * ```
 */
export function createVideoSkin(name: string, tag: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_props, { attrs, slots }) {
      return () => {
        const node = h(
          tag,
          mergeProps(
            {
              style: {
                display: 'block',
                width: '100%',
                aspectRatio: '16 / 9',
              },
            },
            attrs,
          ),
          [
            slots['default']?.(),
            withSlot(slots['poster']?.(), 'poster'),
            withSlot(slots['thumbnail']?.(), 'thumbnail'),
          ],
        )

        return withDirectives(node, [[preservePlayerTree]])
      }
    },
  })
}
