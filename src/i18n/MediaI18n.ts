import '../register/i18n'
import { defineComponent, h } from 'vue'
import type { PropType } from 'vue'

/**
 * Shares the upstream locale with all descendant players and controls.
 */
export const MediaI18n = defineComponent({
  name: 'MediaI18n',
  inheritAttrs: false,
  props: {
    /**
     * Locale tag shared with descendant players and controls. An empty value
     * permits the upstream provider to derive the language.
     * @default ''
     */
    lang: String as PropType<string | undefined>,
    /**
     * Text direction for the localized media controls. An empty value leaves
     * direction up to the upstream provider.
     * @default ''
     */
    dir: String as PropType<'ltr' | 'rtl' | 'auto' | undefined>,
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        'media-i18n',
        { ...attrs, lang: props.lang ?? '', dir: props.dir ?? '' },
        slots['default']?.(),
      )
  },
})
