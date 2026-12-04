import { computed, shallowRef, watch } from 'vue'
import type { ComputedRef } from 'vue'

/**
 * Store contract required for subscribing to a playback snapshot.
 * @template State - Type of the snapshot exposed by the store.
 */
interface SnapshotStore<State> {
  /**
   * Current snapshot, read again each time the store reports a change.
   */
  readonly state: State
  /**
   * Registers a snapshot listener.
   * @param listener - Callback invoked after a store update.
   * @returns A function that removes the listener.
   */
  subscribe: (listener: () => void) => () => void
}

/**
 * Tracks a slice of the active store snapshot and detaches the old subscription when
 * the store changes or the Vue scope ends.
 * @template State - Snapshot type exposed by the store.
 * @template Selected - Value returned by the selector.
 * @param getStore - Reactive getter for the current store.
 * @param selector - Reads a value from the latest snapshot. Preserve its identity when the relevant fields are unchanged.
 * @returns A readonly computed selection, or `undefined` while the store is unavailable.
 *
 * @example
 *
 * ```typescript
 * const paused = useStoreSelection(() => player.value?.store, state => state.paused)
 * console.log(paused.value) // undefined until the player has a store.
 * ```
 */
export function useStoreSelection<State, Selected>(
  getStore: () => SnapshotStore<State> | null | undefined,
  selector: (state: State) => Selected,
): ComputedRef<Selected | undefined> {
  const selection = shallowRef<Selected>()

  watch(
    getStore,
    (store, _previous, onCleanup) => {
      selection.value = store ? selector(store.state) : undefined

      if (!store) {
        return
      }

      onCleanup(
        store.subscribe(() => {
          const next = selector(store.state)

          if (!Object.is(selection.value, next)) {
            selection.value = next
          }
        }),
      )
    },
    {
      immediate: true,
      flush: 'sync',
    },
  )

  return computed(() => selection.value)
}
