import type { ObjectDirective } from 'vue'

/**
 * Upstream element that can report and explicitly release its resources.
 */
interface DestroyableElement extends Element {
  /**
   * Whether the upstream element has already released its resources.
   */
  readonly destroyed: boolean
  /**
   * Permanently disposes of the element’s upstream resources.
   */
  destroy: () => void
}

/**
 * Checks whether an element exposes the upstream disposal contract.
 * @param element - Element discovered in the light or shadow DOM.
 * @returns Whether both the destroy method and the destroyed flag are available.
 */
function isDestroyable(element: Element): element is DestroyableElement {
  return (
    'destroy' in element &&
    typeof element.destroy === 'function' &&
    'destroyed' in element &&
    typeof element.destroyed === 'boolean'
  )
}

/**
 * Cleanup callback for each root managed by the Vue directive.
 */
const disposals = new WeakMap<Element, () => void>()
/**
 * Retention count per element, with its original `keep-alive` state recorded for
 * restoration.
 */
const retentions = new WeakMap<
  DestroyableElement,
  { owners: number; hadKeepAlive: boolean }
>()

/**
 * Keeps an upstream element alive while a Vue-managed root owns it.
 * @param element - Element to retain across DOM disconnection.
 */
function retain(element: DestroyableElement) {
  const retained = retentions.get(element)

  if (retained) {
    retained.owners++

    return
  }

  retentions.set(element, {
    owners: 1,
    hadKeepAlive: element.hasAttribute('keep-alive'),
  })
  element.setAttribute('keep-alive', '')
}

/**
 * Releases one owner and disposes a disconnected element after its last owner releases
 * it.
 * @param element - Element previously retained by a managed root.
 */
function release(element: DestroyableElement) {
  const retained = retentions.get(element)

  if (!retained || --retained.owners > 0) {
    return
  }

  retentions.delete(element)

  if (!retained.hadKeepAlive) {
    element.removeAttribute('keep-alive')
  }

  if (!element.isConnected && !element.destroyed) {
    element.destroy()
  }
}

/**
 * Vue owns disposal of a player's custom elements, including skin shadow controls.
 * Upstream otherwise permanently destroys them after two disconnected frames.
 */
export const preservePlayerTree: ObjectDirective<HTMLElement> = {
  beforeMount(root) {
    // Nested Vue wrappers retain their own subtree while individually cached.
    const retained = new Set<DestroyableElement>()
    const observer = new MutationObserver(records => {
      // Only element nodes (Node.ELEMENT_NODE, 1) can change the retained set.
      if (
        records.some(record =>
          [...record.addedNodes, ...record.removedNodes].some(
            node => node.nodeType === 1,
          ),
        )
      ) {
        sync()
      }
    })

    function sync() {
      observer.disconnect()
      observer.observe(root, { childList: true, subtree: true })
      const current = new Set<DestroyableElement>()

      function visit(element: Element) {
        if (isDestroyable(element)) {
          current.add(element)

          if (!retained.has(element)) {
            retained.add(element)
            retain(element)
          }
        }

        for (const child of element.children) {
          visit(child)
        }

        if (element.shadowRoot) {
          observer.observe(element.shadowRoot, {
            childList: true,
            subtree: true,
          })

          for (const child of element.shadowRoot.children) {
            visit(child)
          }
        }
      }

      visit(root)

      for (const element of retained) {
        if (!current.has(element)) {
          retained.delete(element)
          release(element)
        }
      }
    }

    sync()
    disposals.set(root, () => {
      observer.disconnect()

      for (const element of retained) {
        release(element)
      }

      retained.clear()
    })
  },
  unmounted(root) {
    disposals.get(root)?.()
    disposals.delete(root)
  },
}
