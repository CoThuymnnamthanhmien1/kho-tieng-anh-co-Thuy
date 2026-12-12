# Original song library – Team cô Thúy

This folder is reserved for 11 original preschool songs. Each topic has an English title, bilingual lyrics and movement suggestions in `src/data.ts`.

## Required MP3 filenames

The published app expects one MP3 per topic:

1. `song-01-hello-my-school.mp3`
2. `song-02-this-is-me.mp3`
3. `song-03-my-lovely-family.mp3`
4. `song-04-what-do-you-want-to-be.mp3`
5. `song-05-animals-around-us.mp3`
6. `song-06-little-garden.mp3`
7. `song-07-lets-go.mp3`
8. `song-08-happy-tet.mp3`
9. `song-09-hows-the-weather.mp3`
10. `song-10-i-love-vietnam.mp3`
11. `song-11-primary-school.mp3`

## Upload workflow

After the 11 songs have been generated and exported as MP3, place all 11 files at the root of a ZIP archive named:

`Team_Co_Thuy_11_Bai_Hat_MP3.zip`

Upload that ZIP to `assets-upload/` in the GitHub repository. GitHub Actions automatically extracts the songs to this folder, validates that exactly one MP3 exists for each topic, builds the app and publishes the updated website.

## Music direction

- Original children's music; do not imitate a named artist or existing song.
- One friendly female English (US) lead vocal.
- Clear diction, gentle and cheerful delivery.
- Preschool-friendly melody, moderate tempo, simple repetitive chorus.
- Short duration, around 60–90 seconds per song.
- Light, bright accompaniment; avoid loud percussion or dense arrangements.
- The lyrics are original and bilingual translations are provided in the app.

## Current state

Lyrics, Vietnamese translations and movement guides are integrated into the app. The 11 sung MP3 tracks are not yet present. Until the MP3 ZIP is uploaded, the app displays the lyrics and provides browser text-to-speech as a pronunciation aid, not as a sung recording.
