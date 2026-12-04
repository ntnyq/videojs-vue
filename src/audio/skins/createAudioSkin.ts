import { defineComponent, h, mergeProps, withDirectives } from 'vue'
import { preservePlayerTree } from '../../player/preservePlayerTree'
import { withSlot } from '../../player/withSlot'

/**
 * Wraps a registered audio skin element with Vue slot forwarding and lifecycle
 * handling.
 * @param name - Vue component name.
 * @param tag - Tag name of the upstream skin custom element.
 * @returns A Vue component that forwards attributes and assigns native slots.
 *
 * @example
 *
 * ```typescript
 * import 'videojs-vue/audio/skins/default'
 *
 * const Skin = createAudioSkin('CustomAudioSkin', 'audio-skin')
 * // The poster slot is passed through to the upstream skin.
 * ```
 */
export function createAudioSkin(name: string, tag: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_props, { attrs, slots }) {
      return () => {
        const node = h(
          tag,
          mergeProps(
            {
              style: { display: 'block', width: '100%' },
            },
            attrs,
          ),
          [slots['default']?.(), withSlot(slots['poster']?.(), 'poster')],
        )

        return withDirectives(node, [[preservePlayerTree]])
      }
    },
  })
}
