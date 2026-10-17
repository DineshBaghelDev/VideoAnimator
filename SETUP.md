# VideoAnimator setup on Windows

This project keeps the Node/Remotion app independent from Python/PyTorch model environments. Install the model services only when you are ready to download their large weights.

## 1. System tools

Install these first and reopen PowerShell:

- Git: <https://git-scm.com/download/win>
- FFmpeg: <https://ffmpeg.org/download.html>
- uv: <https://docs.astral.sh/uv/getting-started/installation/>
- Blender: <https://www.blender.org/download/>
- Kdenlive: <https://kdenlive.org/download/>
- Audacity: <https://www.audacityteam.org/download/windows/>

Run `npm run check:environment` to see what is available.

## 2. Voicebox

Voicebox is the local voice studio at <https://github.com/jamiepine/voicebox>. The easiest Windows path is its downloadable MSI from <https://voicebox.sh>. It supports local voice cloning, TTS, Whisper transcription, a Stories editor, and a REST API.

After installing Voicebox, generate narration in the app and save/export WAV files into this project's `public/audio/` folder. Voicebox's local API is normally available at `http://127.0.0.1:17493`.

Example API calls:

```powershell
curl.exe http://127.0.0.1:17493/profiles
curl.exe -X POST http://127.0.0.1:17493/transcribe -F "audio=@recording.wav" -F "model=whisper-turbo"
```

## 3. ACE-Step 1.5

ACE-Step is the preferred music-generation service in this stack. Its current Windows guidance uses Python 3.11–3.12, `uv`, and a separate repository. The project supports a Gradio UI and a local REST API.

```powershell
Set-Location ..
git clone https://github.com/ACE-Step/ACE-Step-1.5.git ACE-Step-1.5
Set-Location .\ACE-Step-1.5
uv sync
uv run acestep
```

The UI is normally available at `http://localhost:7860`. For an API server:

```powershell
uv run acestep-api
```

Use the lightweight/DiT-only configuration on low-VRAM systems. Model downloads happen on first use and can consume many gigabytes.

## 4. Stable Audio Open

Stable Audio Open is best kept in its own environment because it uses a different Python/PyTorch dependency set. The official implementation is `stable-audio-tools`.

```powershell
Set-Location ..
git clone https://github.com/Stability-AI/stable-audio-tools.git stable-audio-tools
Set-Location .\stable-audio-tools
uv sync
uv run python run_gradio.py --pretrained-name stabilityai/stable-audio-open-1.0
```

You must accept the model terms on Hugging Face before downloading the checkpoint. Use this model mainly for short samples, textures, and sound-design layers; ACE-Step is the better fit for full musical ideas.

## 5. Free animation and editing tools

- **Blender**: best all-round free choice for 3D, camera animation, particles, and compositing.
- **Kdenlive**: best free/open-source timeline editor for assembly and finishing.
- **OpenToonz**: 2D cut-out and traditional animation.
- **Krita**: hand-drawn frame-by-frame animation.
- **Godot**: interactive 2D/3D animation and realtime scenes.
- **Natron**: node-based compositing.
- **OBS Studio**: free screen/camera capture.

## 6. Suggested workflow

```text
Script/storyboard
  -> Blender / Krita / OpenToonz for visuals
  -> Voicebox for narration and dialogue
  -> ACE-Step / Stable Audio Open for music and sound design
  -> Remotion for programmable titles, transitions, captions, and assembly
  -> FFmpeg or Kdenlive for final delivery and platform-specific exports
```

The Remotion starter composition is intentionally small. Replace its placeholder JSX with media sequences once assets exist in `public/`.
