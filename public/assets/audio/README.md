# Audio library – Team cô Thúy

This folder reserves the audio library for the 11 preschool English topics.

## Current state

- 55 vocabulary audio scripts are indexed in `manifest.json`.
- 33 phrase audio scripts are indexed in `manifest.json`.
- The app currently uses the browser's English SpeechSynthesis voice as a free fallback.
- No MP3 files have been generated or uploaded yet.

## MP3 naming convention

Use MP3 files with a clear, slow English voice suitable for preschool children.

- Voice: English (US), warm, clear, friendly, moderate-slow pace.
- Suggested sample rate: 44.1 kHz.
- Keep each vocabulary word and each short phrase in its own file.
- Do not include a child's name, voice, or personal information.

Example:
```
topic-1/words/school.mp3
topic-1/words/teacher.mp3
topic-1/phrases/hello-teacher.mp3
topic-1/phrases/this-is-my-school.mp3
```

The app checks for the MP3 file first. If the file is not present, it falls back to browser SpeechSynthesis.

## Copyright and privacy

Only upload audio that the school/team owns or has permission to use. For songs, prefer official video links or original/licensed recordings. Do not upload recordings of children without the required permissions and safeguards.

## Future shared uploads

To let teachers upload and replace audio from the admin screen, connect a protected backend and storage service (for example, Supabase Storage) with teacher-only write permissions. The public app should have read-only access to approved learning materials.
