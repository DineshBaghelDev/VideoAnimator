# VideoAnimator

A local-first setup for movies, animation, motion graphics, editing, and AI-assisted sound.

## Core stack

- **Remotion** — React-based motion graphics and programmable video timelines.
- **FFmpeg** — media conversion, muxing, trimming, and automation.
- **Blender** — free/open-source 3D animation, rendering, and compositing.
- **Kdenlive** — free/open-source timeline editor for finishing and assembly.
- **Audacity** — free/open-source audio cleanup and editing.
- **Voicebox** — local voice studio for narration, cloning, speech, and transcription.
- **ACE-Step 1.5** — local music generation, with an API/Gradio mode.
- **Stable Audio Open** — local text-to-audio generation for short samples and sound design.

## Quick start

```powershell
npm run dev
```

Open the URL printed by Remotion Studio and select `VideoAnimatorStarter`.

Run checks:

```powershell
npm run lint
npm run check:environment
```

Render the starter composition:

```powershell
npm run render
```

See [SETUP.md](./SETUP.md) for the model/service installation steps.

## Project layout

```text
src/          Remotion compositions
public/       media assets used by compositions
scripts/      local environment checks
out/          rendered video exports
SETUP.md      tool and model setup notes
```
