import { defineComponent, h, withDirectives } from 'vue'
import type {
  ComponentObjectPropsOptions,
  Directive,
  DirectiveBinding,
} from 'vue'
import { preservePlayerTree } from '../player/preservePlayerTree'

/**
 * Converts camelCase property names to the kebab-case attribute names used in server
 * rendering.
 * @param property - Declared Vue prop name.
 * @returns The corresponding HTML attribute name.
 */
function toAttributeName(property: string) {
  return property.replaceAll(/[A-Z]/gu, letter => `-${letter.toLowerCase()}`)
}

/**
 * Wraps a registered custom element as a Vue component. On the client it writes
 * declared props as DOM properties and restores element defaults when a prop is
 * removed. Server rendering serializes strings, numbers, and true Boolean props as
 * attributes.
 * @template Props - Runtime Vue prop definitions for the element.
 * @param name - Vue component name.
 * @param tag - Registered custom element tag.
 * @param props - Vue prop definitions forwarded to the element.
 * @returns A component that forwards attributes and default-slot content.
 *
 * @example
 *
 * ```typescript
 * import { h } from 'vue'
 * import 'videojs-vue/ui/seek-button'
 *
 * const SeekBack = createElementComponent('SeekBack', 'media-seek-button', {
 *   seconds: Number,
 * })
 * const button = h(SeekBack, { seconds: -10 }) // Seeks back 10 seconds when activated.
 * ```
 */
export function createElementComponent<
  Props extends ComponentObjectPropsOptions,
>(name: string, tag: string, props: Props) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props,
    setup(values, { attrs, slots }) {
      const defaults = new Map<string, unknown>()

      function syncProperties(
        element: HTMLElement,
        { value, oldValue }: DirectiveBinding<Record<string, unknown>>,
      ) {
        for (const [key, next] of Object.entries(value)) {
          if (!Object.is(next, oldValue?.[key])) {
            // Removing a Vue prop restores the element's original property.
            Reflect.set(
              element,
              key,
              next === undefined ? defaults.get(key) : next,
            )
          }
        }
      }

      const properties: Directive<HTMLElement, Record<string, unknown>> = {
        created(element) {
          // Hydrated elements may already have applied their server attributes.
          const source = Object.keys(props).some(key =>
            element.hasAttribute(toAttributeName(key)),
          )
            ? element.ownerDocument.createElement(tag)
            : element

          for (const key of Object.keys(props)) {
            defaults.set(key, Reflect.get(source, key))
          }
        },
        beforeMount: syncProperties,
        updated: syncProperties,
        getSSRProps({ value }) {
          const attributes: Record<string, string | number> = {}

          for (const [key, next] of Object.entries(value)) {
            if (
              next === true ||
              typeof next === 'string' ||
              typeof next === 'number'
            ) {
              attributes[toAttributeName(key)] = next === true ? '' : next
            }
          }

          return attributes
        },
      }

      return () =>
        withDirectives(h(tag, attrs, slots['default']?.()), [
          [properties, { ...values }],
          [preservePlayerTree],
        ])
    },
  })
}
