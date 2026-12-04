import { cloneVNode, createVNode, Fragment, isVNode } from 'vue'
import type { VNodeChild } from 'vue'

/**
 * Assigns a native slot to rendered nodes while preserving keyed Vue fragment groups.
 * @param node - Content returned by a Vue slot.
 * @param slot - Native slot name for each rendered element.
 * @returns Content with its fragment boundaries and keys preserved.
 *
 * @example
 *
 * ```typescript
 * import { h } from 'vue'
 *
 * const poster = withSlot(h('img', { src: '/poster.jpg' }), 'poster')
 * // The rendered image is assigned to the host’s 'poster' slot.
 * ```
 */
export function withSlot(node: VNodeChild, slot: string): VNodeChild {
  if (Array.isArray(node)) {
    return node.map(child => withSlot(child, slot))
  }

  if (!isVNode(node)) {
    return node
  }

  if (node.type === Fragment && Array.isArray(node.children)) {
    // Rebuild the fragment so compiled block optimizations cannot skip rewritten children.
    return createVNode(
      Fragment,
      node.key === null ? null : { key: node.key },
      node.children.map(child => withSlot(child, slot)),
    )
  }

  return cloneVNode(node, { slot })
}
