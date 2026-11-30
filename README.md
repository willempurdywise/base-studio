# Base Studio

Turn your running prototype into a product video. Base Studio provides a floating settings panel, an exporter and timestamped video review. Its launcher and settings overlay the full-window prototype without resizing, restyling or editing it. It records the actual interface and its native animations; you do not need to install or clone Base Surfaces.

## Install

In Codex, ask:

```text
Install the Base Studio skill from https://github.com/willempurdywise/base-studio at .agents/skills/base-studio.
```

You need access to this repository. Alternatively, download [base-studio.zip](packages/base-studio.zip), extract the `base-studio` folder into `~/.codex/skills/`, and start a new Codex chat. If replacing an older installation, back it up outside the skills folder first so duplicate skills are not offered.

### One-time dependencies

Requires **Node.js 20+ and internet access for the initial setup**. Base Studio installs its own FFmpeg encoder and Chromium browser; no separate FFmpeg or Base Surfaces installation is needed.

```sh
cd ~/.codex/skills/base-studio/app
node setup.mjs
```

Codex can run this for you after installing the skill. The setup command installs the locked dependencies, downloads the correct platform binaries and checks H.264 encoding. Run it again after updating. If a download fails, setup stops with the error before any recording begins. Linux hosts may also need Chromium's OS libraries via `npx playwright install-deps chromium`.

The portable ZIP contains the setup and dependency lockfile; platform-specific binaries are downloaded during setup rather than shipping a single machine's executable. Optional `FFMPEG_PATH` accepts an absolute encoder path for managed environments.

## Use with your prototype

1. Open your existing prototype project in Codex.
2. Ask: **Use $base-studio to open this prototype.** The agent starts or reuses your prototype and opens Base Studio against its verified local URL.
3. Open the circular button at the top right. Choose the video format, pace, background, cursor, looping animation and drop shadow. Write the journey in the storyboard field.
4. Click **Copy settings**, then paste the copied brief into the same project chat. The agent rehearses the journey and renders it.
5. Review the video in the existing Base Studio tab. Scrub to a moment, add comments and use **Copy comments** to request a revision. Use **Download video** to export the MP4.

Videos, backgrounds and briefs stay in your prototype project's `.base-studio/renders/` directory. No prototype source or account data is bundled with this skill.

## What is supported

- Desktop and mobile web prototypes; landscape, square and portrait exports.
- Native CSS/WAAPI and JavaScript animation timelines sampled at 60 fps.
- Continuous interaction pacing, readable pauses, optional cursor, loop fades and subtle frame shadows.
- Light/dark appearance preservation, uploaded backgrounds and timestamped editable review comments.

Custom device shells may need a development-only adapter after inspecting their DOM. Included Base Surfaces and custom-keyboard adapters are optional examples, not dependencies. Animated images, embedded videos and external clocks need separate capture verification. The agent must inspect and rehearse your prototype rather than invent missing screens.

## Advanced setup

From the installed skill's `app` folder:

```sh
PORT=4173 BASE_STUDIO_PROTOTYPE_URL=http://127.0.0.1:3000/ BASE_STUDIO_OUTPUT_DIR=/absolute/project/.base-studio/renders npm run dev
```

Use your prototype's actual URL and an unused editor port. Each concurrently open prototype needs its own editor process and output folder. Configure observed external image/font origins using `BASE_STUDIO_ASSET_ORIGINS` when needed.

See [setup for other prototypes](.agents/skills/base-studio/references/other-prototypes.md) and [appearance integration](.agents/skills/base-studio/references/prototype-appearance.md).

## Validate the exporter

From the skill's `app` directory, run `node tests/offline-capture.mjs`. This checks 30 distinct samples in a native 500 ms animation, exact 1/60-second spacing and the native completion event. Inspect exported videos as well.
