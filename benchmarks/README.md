# Consumer bundle measurements

`baseline.json` was captured before the entry split from commit `0632d76`, using
Rolldown 1.2.13, production defines, minification, and gzip level 9. Sizes are
bytes. Vue is external; Video.js and other dependencies are bundled normally.
`videoDefault` and `audioDefault` refer to aggregate players in the baseline,
and to fixed default-skin entries in current measurements.

Run `pnpm build && pnpm size` for current results. The full report, including
static and dynamic chunk imports and normalized module IDs, is written to
`.cache/bundle-size/report.json`. Initial sizes include all statically reachable
chunks; asynchronous and total sizes sum each emitted chunk once. Lazy locale
chunks are included in the asynchronous totals, not assumed to be downloaded
on initial load.

`budgets.json` has fixed gzip ceilings with approximately 5% headroom, rounded
up to the next 100 bytes. Scenarios without async imports retain a zero async
budget. `pnpm size:check` enforces both these ceilings and module boundaries,
including positive checks that required custom-element registrations survive.
Do not raise a budget without investigating and explaining the change.

The `--baseline` option is for explicitly recording legacy-entry measurements;
it overwrites `baseline.json`. It cannot reconstruct the historical commit from
the current source tree. CI never uses that option or updates budgets.

`pnpm play:build && pnpm size:play` separately measures the default playground
page through Vite's manifest, including Vue and demo UI dependencies. It also
checks that audio, custom-control, and HLS examples remain lazy.

## Video.js 10.3 budget update

The workspace dependency update upgraded Video.js HTML and the optional HLS
adapter from 10.0.1 to 10.3.0 without updating the 10.0.1 bundle ceilings. Six
scenarios already exceeded their budgets before the lifecycle and hydration
fixes below. The HLS scenarios also move hls.js from 1.6.7 to 1.7.3 and account
for most of the growth in bundled upstream code. The wrapper fixes additionally
retain independently cached controls/skins and serialize initial control
configuration for SSR.

The table records gzip bytes with the same Rolldown 1.2.13 measurement setup.
Only exceeded ceilings are raised, retaining approximately 5% headroom rounded
up to 100 bytes. Zero async ceilings, registration checks, optional HLS
isolation, and preset/skin boundaries remain enforced by `pnpm size:check`.

| Scenario / phase       | Previous ceiling | Before wrapper fixes | After fixes | New ceiling |
| ---------------------- | ---------------: | -------------------: | ----------: | ----------: |
| `videoCore` / initial  |           14,400 |               15,022 |      15,088 |      15,900 |
| `videoCore` / total    |           14,400 |               15,022 |      15,088 |      15,900 |
| `audioCore` / initial  |           10,000 |               10,794 |      10,858 |      11,500 |
| `audioCore` / total    |           10,000 |               10,794 |      10,858 |      11,500 |
| `playButton` / initial |           13,400 |               14,073 |      14,554 |      15,300 |
| `playButton` / total   |           13,400 |               14,073 |      14,554 |      15,300 |
| `hlsStatic` / initial  |          254,300 |              274,065 |     274,152 |     287,900 |
| `hlsStatic` / total    |          319,300 |              336,818 |     336,905 |     353,800 |
| `hlsDynamic` / async   |          236,900 |              255,684 |     255,685 |     268,500 |
| `hlsDynamic` / total   |          320,900 |              338,088 |     338,173 |     355,100 |
| `liveButton` / initial |           12,000 |               12,420 |      12,897 |      13,600 |
| `liveButton` / total   |           12,000 |               12,420 |      12,897 |      13,600 |

## Video.js 10.7.1 budget update

Video.js 10.7.1 adds text-track and cue modules to the initial player and
control bundles. The affected entry graphs that previously had no async
chunks now load `@videojs/core`'s WebVTT parser on demand. That chunk measures
450–452 gzip bytes, so those async ceilings are now 500 bytes.

The table compares gzip bytes at `06ed4cd` and after the upgrade. Rebundling
the upgraded core entries with the previous Rolldown version changed their
initial sizes by at most 3 bytes. Each exceeded ceiling was recalculated with
5% headroom, rounded up to the next 100 bytes.

| Scenario / phase       | Video.js 10.3.0 | Video.js 10.7.1 | New ceiling |
| ---------------------- | --------------: | --------------: | ----------: |
| `videoCore` / initial  |          15,101 |          19,868 |      20,900 |
| `audioCore` / initial  |          10,872 |          17,509 |      18,400 |
| `liveCore` / initial   |          13,968 |          19,804 |      20,800 |
| `playButton` / initial |          14,553 |          19,069 |      20,100 |

## Video.js 10.10.0 budget update

The default and neutral live skins now import the context menu, loop and
controls toggles, audio track selector and quality selector. These modules
enter the initial bundle through the upstream skin registrations. The two
live skins exceeded their initial and total gzip ceilings. Their new limits
include 5% headroom rounded up to 100 bytes. Both async chunks measure 453
gzip bytes and retain the 500-byte limit.

| Scenario / phase        | Video.js 10.7.1 | Video.js 10.10.0 | New ceiling |
| ----------------------- | --------------: | ---------------: | ----------: |
| `liveDefault` / initial |          71,274 |           78,857 |      82,800 |
| `liveDefault` / total   |          71,724 |           79,310 |      83,300 |
| `liveNeutral` / initial |          71,291 |           78,976 |      83,000 |
| `liveNeutral` / total   |          71,741 |           79,429 |      83,500 |
