import { VideoPlayer } from 'videojs-vue'
import { AudioPlayer } from 'videojs-vue/audio'
import {
  useAudioPlayerActions,
  useAudioPlayerState,
} from 'videojs-vue/audio/composables'
import { AudioPlayerRoot, Audio } from 'videojs-vue/audio/core'
import type { AudioPlayerHandle } from 'videojs-vue/audio/core'
import { AudioPlayer as DefaultAudioPlayer } from 'videojs-vue/audio/default'
import { AudioPlayer as NeutralAudioPlayer } from 'videojs-vue/audio/neutral'
import { LiveVideoPlayer } from 'videojs-vue/live'
import {
  useLiveVideoPlayerActions,
  useLiveVideoPlayerState,
} from 'videojs-vue/live/composables'
import { LiveVideoPlayerRoot } from 'videojs-vue/live/core'
import type { LiveVideoPlayerHandle } from 'videojs-vue/live/core'
import { LiveVideoPlayer as DefaultLiveVideoPlayer } from 'videojs-vue/live/default'
import { LiveVideoPlayer as NeutralLiveVideoPlayer } from 'videojs-vue/live/neutral'
import { MediaContainer } from 'videojs-vue/ui/container'
import { VideoPlayer as CompatVideoPlayer } from 'videojs-vue/video/compat'
import type { VideoMediaComponent } from 'videojs-vue/video/compat'
import {
  useVideoPlayerActions,
  useVideoPlayerState,
} from 'videojs-vue/video/composables'
import { VideoPlayerRoot, Video } from 'videojs-vue/video/core'
import type { VideoPlayerHandle } from 'videojs-vue/video/core'
import { VideoPlayer as DefaultVideoPlayer } from 'videojs-vue/video/default'
import { VideoPlayer as LegacyVideoPlayer } from 'videojs-vue/video/legacy'
import { VideoPlayer as NeutralVideoPlayer } from 'videojs-vue/video/neutral'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { defineComponent, h, KeepAlive, shallowRef } from 'vue'
import type { Component } from 'vue'
import { cleanup, disposals, mount, settle, reconnectPlayer } from '../helpers'
import { installMediaSelections } from '../mediaSelections'

describe('published package', () => {
  afterEach(cleanup)

  it('exposes selection actions from the built player and composables', async () => {
    expect.hasAssertions()

    const player = shallowRef<VideoPlayerHandle | null>(null)
    let actions: ReturnType<typeof useVideoPlayerActions> | undefined
    const { container } = mount(
      defineComponent({
        setup() {
          actions = useVideoPlayerActions(player)
          return () => h(VideoPlayer, { ref: player })
        },
      }),
    )
    await settle()
    const { videoRenditions, tracks } = installMediaSelections(
      container.querySelector('video')!,
    )
    await settle()
    actions!.selectVideoRendition('1080p')
    player.value!.selectAudioTrack('zh')

    expect(videoRenditions.selectedIndex).toBe(1)
    expect(tracks[1]!.enabled).toBe(true)

    player.value!.selectVideoRendition('auto')

    expect(videoRenditions.selectedIndex).toBe(-1)

    expectTypeOf(actions!.selectVideoRendition).parameters.toEqualTypeOf<
      [id: string]
    >()
    expectTypeOf(actions!.selectAudioTrack).toEqualTypeOf<
      (id: string) => void
    >()
  })

  it('keeps video skin and exposed handle types', () => {
    expect.assertions(0)

    h(CompatVideoPlayer, { skin: 'compat' })
    // @ts-expect-error A fixed compat player cannot select the default skin.
    h(CompatVideoPlayer, { skin: 'default' })
    // @ts-expect-error A fixed default player cannot select the compat skin.
    h(DefaultVideoPlayer, { skin: 'compat' })
    // @ts-expect-error The aggregate player still selects default or neutral.
    h(VideoPlayer, { skin: 'compat' })
    // @ts-expect-error A fixed neutral player cannot select the default skin.
    h(NeutralVideoPlayer, { skin: 'default' })
    // @ts-expect-error The legacy player cannot select a modern skin.
    h(LegacyVideoPlayer, { skin: 'neutral' })

    expectTypeOf<
      InstanceType<typeof VideoPlayer>['$props']['skin']
    >().toEqualTypeOf<'default' | 'neutral' | undefined>()
    expectTypeOf<
      InstanceType<typeof CompatVideoPlayer>['$props']['skin']
    >().toEqualTypeOf<'compat' | undefined>()
    expectTypeOf<
      InstanceType<typeof CompatVideoPlayer>
    >().toExtend<VideoPlayerHandle>()
    expectTypeOf<
      InstanceType<typeof LegacyVideoPlayer>['$props']['skin']
    >().toEqualTypeOf<'legacy' | undefined>()
    expectTypeOf<
      InstanceType<typeof LegacyVideoPlayer>
    >().toExtend<VideoPlayerHandle>()

    expectTypeOf<VideoMediaComponent>().toEqualTypeOf<typeof Video>()

    // @ts-expect-error A fixed default player cannot select a neutral skin.
    h(DefaultVideoPlayer, { skin: 'neutral' })

    expectTypeOf<
      InstanceType<typeof DefaultVideoPlayer>['$props']['skin']
    >().toEqualTypeOf<'default' | undefined>()
    expectTypeOf<
      InstanceType<typeof NeutralVideoPlayer>['$props']['skin']
    >().toEqualTypeOf<'neutral' | undefined>()
    expectTypeOf<
      InstanceType<typeof DefaultVideoPlayer>
    >().toExtend<VideoPlayerHandle>()
  })

  it('keeps audio skin and exposed handle types', () => {
    expect.assertions(0)

    h(AudioPlayer, { skin: 'neutral' })
    // @ts-expect-error The aggregate player only accepts default and neutral.
    h(AudioPlayer, { skin: 'compat' })
    // @ts-expect-error The fixed default player cannot select the neutral skin.
    h(DefaultAudioPlayer, { skin: 'neutral' })
    // @ts-expect-error The fixed neutral player cannot select the default skin.
    h(NeutralAudioPlayer, { skin: 'default' })

    expectTypeOf<
      InstanceType<typeof AudioPlayer>['$props']['skin']
    >().toEqualTypeOf<'default' | 'neutral' | undefined>()
    expectTypeOf<
      InstanceType<typeof DefaultAudioPlayer>['$props']['skin']
    >().toEqualTypeOf<'default' | undefined>()
    expectTypeOf<
      InstanceType<typeof NeutralAudioPlayer>['$props']['skin']
    >().toEqualTypeOf<'neutral' | undefined>()
    expectTypeOf<
      | InstanceType<typeof AudioPlayer>
      | InstanceType<typeof DefaultAudioPlayer>
      | InstanceType<typeof NeutralAudioPlayer>
    >().toExtend<AudioPlayerHandle>()
  })

  it('keeps live video skin and exposed handle types', () => {
    expect.assertions(0)

    h(LiveVideoPlayer, { skin: 'neutral' })
    // @ts-expect-error The aggregate player only accepts default and neutral.
    h(LiveVideoPlayer, { skin: 'compat' })
    // @ts-expect-error The fixed default player cannot select the neutral skin.
    h(DefaultLiveVideoPlayer, { skin: 'neutral' })
    // @ts-expect-error The fixed neutral player cannot select the default skin.
    h(NeutralLiveVideoPlayer, { skin: 'default' })

    expectTypeOf<
      InstanceType<typeof LiveVideoPlayer>['$props']['skin']
    >().toEqualTypeOf<'default' | 'neutral' | undefined>()
    expectTypeOf<
      InstanceType<typeof DefaultLiveVideoPlayer>['$props']['skin']
    >().toEqualTypeOf<'default' | undefined>()
    expectTypeOf<
      InstanceType<typeof NeutralLiveVideoPlayer>['$props']['skin']
    >().toEqualTypeOf<'neutral' | undefined>()
    expectTypeOf<
      | InstanceType<typeof LiveVideoPlayer>
      | InstanceType<typeof DefaultLiveVideoPlayer>
      | InstanceType<typeof NeutralLiveVideoPlayer>
    >().toExtend<LiveVideoPlayerHandle>()
  })

  describe.each<{
    name: string
    Root: Component
    Media: Component
    state:
      | typeof useVideoPlayerState
      | typeof useAudioPlayerState
      | typeof useLiveVideoPlayerState
    actions:
      | typeof useVideoPlayerActions
      | typeof useAudioPlayerActions
      | typeof useLiveVideoPlayerActions
  }>([
    {
      name: 'video',
      Root: VideoPlayerRoot,
      Media: Video,
      state: useVideoPlayerState,
      actions: useVideoPlayerActions,
    },
    {
      name: 'live',
      Root: LiveVideoPlayerRoot,
      Media: Video,
      state: useLiveVideoPlayerState,
      actions: useLiveVideoPlayerActions,
    },
    {
      name: 'audio',
      Root: AudioPlayerRoot,
      Media: Audio,
      state: useAudioPlayerState,
      actions: useAudioPlayerActions,
    },
  ])('$name cross-entry context', ({ Root, Media, state, actions }) => {
    it('shares injected state and commands with media binding and cleans up', async () => {
      expect.hasAssertions()

      const player = shallowRef<
        VideoPlayerHandle | AudioPlayerHandle | LiveVideoPlayerHandle | null
      >(null)
      const Child = defineComponent({
        setup() {
          const paused = state(snapshot => snapshot.paused)
          const commands = actions()
          return () =>
            h(
              'button',
              { onClick: () => commands.play() },
              String(paused.value),
            )
        },
      })
      const { container, unmount } = mount(
        defineComponent(
          () => () =>
            h(
              Root,
              { ref: player },
              {
                default: () =>
                  h(MediaContainer, null, {
                    default: () => [h(Media), h(Child)],
                  }),
              },
            ),
        ),
      )
      await settle()

      expect(player.value?.media).toBe(container.querySelector('video, audio'))
      expect(container.querySelector('button')?.textContent).toBe('true')

      container.querySelector('button')?.click()
      await settle()

      expect(container.querySelector('button')?.textContent).toBe('false')

      const handle = player.value!
      unmount()
      disposals.pop()

      expect(handle.store).toBeNull()
      expect(handle.media).toBeNull()
    })
  })

  describe.each<{ name: string; Player: Component; tag: string }>([
    {
      name: 'compat video',
      Player: CompatVideoPlayer,
      tag: 'video-compat-skin',
    },
    { name: 'default video', Player: DefaultVideoPlayer, tag: 'video-skin' },
    {
      name: 'neutral video',
      Player: NeutralVideoPlayer,
      tag: 'video-neutral-skin',
    },
    {
      name: 'default live',
      Player: DefaultLiveVideoPlayer,
      tag: 'live-video-skin',
    },
    {
      name: 'neutral live',
      Player: NeutralLiveVideoPlayer,
      tag: 'live-video-neutral-skin',
    },
    { name: 'default audio', Player: DefaultAudioPlayer, tag: 'audio-skin' },
    {
      name: 'neutral audio',
      Player: NeutralAudioPlayer,
      tag: 'audio-neutral-skin',
    },
  ])('$name published component', ({ Player, tag }) => {
    it('forwards events, props, slots and handles through KeepAlive and disposal', async () => {
      expect.hasAssertions()

      const player = shallowRef<
        VideoPlayerHandle | AudioPlayerHandle | LiveVideoPlayerHandle | null
      >(null)
      const visible = shallowRef(true)
      const volume = shallowRef(0.4)
      const played = vi.fn()
      const updated = vi.fn()
      const ready = vi.fn()
      const { container, unmount } = mount(
        defineComponent(
          () => () =>
            h(KeepAlive, null, {
              default: () =>
                visible.value
                  ? h(
                      Player,
                      {
                        ref: player,
                        volume: volume.value,
                        title: 'Published',
                        onPlay: played,
                        onReady: ready,
                        'onUpdate:volume': updated,
                      },
                      {
                        poster: () => h('img', { src: '/poster.jpg' }),
                        thumbnail: () => h('img', { src: '/thumbnail.jpg' }),
                      },
                    )
                  : h('div'),
            }),
        ),
      )
      await settle()
      const handle = player.value!
      const media = handle.media!

      expect(handle.store?.title).toBe('Published')
      expect(media.volume).toBe(0.4)
      expect(container.querySelector(`${tag} img`)?.getAttribute('slot')).toBe(
        'poster',
      )

      volume.value = 0.7
      await settle()

      expect(media.volume).toBe(0.7)

      media.volume = 0.2
      await settle()

      expect(updated).toHaveBeenLastCalledWith(0.2)

      const event = new Event('play')
      media.dispatchEvent(event)

      expect(played).toHaveBeenCalledWith(event)

      await handle.play()
      visible.value = false
      await settle()

      expect(media.paused).toBe(true)
      expect(handle.store).toBeNull()

      await reconnectPlayer(() => {
        visible.value = true
      })

      expect(handle.store).not.toBeNull()
      expect(handle.store?.target?.container?.isConnected).toBe(true)
      expect(ready).toHaveBeenCalledTimes(2)

      unmount()
      disposals.pop()

      expect(handle.store).toBeNull()

      played.mockClear()
      media.dispatchEvent(event)

      expect(played).not.toHaveBeenCalled()
    })
  })
})
