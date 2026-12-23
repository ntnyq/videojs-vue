import { describe, expect, it, vi } from 'vitest'
import { effectScope, ref, watch } from 'vue'
import { useStoreSelection } from '../../../src/composables/useStoreSelection'

describe('useStoreSelection', () => {
  it('tracks the subtitle index independently of store updates', () => {
    const tracks = [{ language: 'en' }, { language: 'zh' }]
    const index = ref(0)
    const unsubscribe = vi.fn()
    const subscribe = vi.fn((_listener: () => void) => unsubscribe)
    const store = { state: { tracks }, subscribe }
    const scope = effectScope()
    const changed = vi.fn()
    const selected = scope.run(() => {
      const track = useStoreSelection(
        () => store,
        state => state.tracks[index.value],
      )
      watch(track, changed, { flush: 'sync' })
      return track
    })!

    expect(selected.value).toBe(tracks[0])
    index.value = 1
    expect(selected.value).toBe(tracks[1])
    expect(subscribe).toHaveBeenCalledTimes(1)

    store.state = { tracks: [...tracks] }
    subscribe.mock.calls[0]![0]()
    expect(selected.value).toBe(tracks[1])
    expect(changed).toHaveBeenCalledTimes(1)

    scope.stop()
    expect(unsubscribe).toHaveBeenCalledTimes(1)
  })
})
