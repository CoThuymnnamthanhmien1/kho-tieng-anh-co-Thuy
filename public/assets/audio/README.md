# Audio library – Team cô Thúy

## Audio files

The application uses 88 separate MP3 pronunciation files:

- 55 vocabulary words across 11 topics.
- 33 short English phrases across 11 topics.
- File names and topic mapping are listed in `manifest.json`.

## Automatic generation

The GitHub Pages workflow installs `espeak-ng` and `lame`, then runs:

```bash
python3 scripts/generate_audio.py
```

The script generates MP3 files under:

```
public/assets/audio/topic-1/words/
public/assets/audio/topic-1/phrases/
...
public/assets/audio/topic-11/words/
public/assets/audio/topic-11/phrases/
```

The files are generated during deployment and included in the published Pages artifact. They are not committed as binary files in the Git repository.

## Voice and quality

The first audio pack uses an offline synthetic English (US) voice with an eSpeak NG female voice variant, slower pace (132 words per minute) and raised pitch for preschool practice. This is a computer-generated voice, not a human native-speaker studio recording. It is suitable as a low-cost first version and can later be replaced with teacher-approved human or premium TTS audio.

## App playback

The app attempts to play the MP3 file first. If the MP3 is unavailable or the browser cannot play it, the app falls back to the browser's English SpeechSynthesis voice.

## Naming convention

Examples:

- `topic-1/words/school.mp3`
- `topic-1/words/teacher.mp3`
- `topic-1/phrases/hello-teacher.mp3`
- `topic-1/phrases/this-is-my-school.mp3`

## Copyright and privacy

Only use audio the school/team owns or has permission to use. Song videos remain external links; do not download and republish copyrighted songs without permission. Do not include children's names, voices, photographs or personal information in these audio assets.
