# Original song library – Team cô Thúy

This folder contains the local MP3 destination for 11 original preschool songs. Each topic has English lyrics, Vietnamese translations and movement suggestions in `src/data.ts`.

## Required MP3 filenames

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

## Generated audio pack

The first independent audio pack has been generated locally and packaged as `Team_Co_Thuy_11_Bai_Hat_MP3.zip`. It contains 11 MP3 tracks, each about 59–72 seconds.

Voice and production disclosure:
- Offline eSpeak English (US) female-style voice variant, delivered rhythmically in a sing-song/chant style.
- Original synthesized accompaniment made for this pack (ukulele-like plucks, piano-like chords, bells, bass and light percussion).
- This is synthetic speech shaped rhythmically over music, not a professional human singing performance.
- The lyrics follow the English lines in the app; the final four lines are repeated once as a chorus reprise.

## Upload workflow

Upload the ZIP named `Team_Co_Thuy_11_Bai_Hat_MP3.zip` to `assets-upload/` in the GitHub repository. GitHub Actions automatically extracts the 11 MP3s into this folder, validates that exactly one MP3 exists for each topic, builds the app and publishes the updated website.

## Rights and privacy

The lyrics and backing arrangement were created for this app. Do not add copyrighted third-party songs without permission. Do not include children's names, voices or personal information in the audio assets.


## Illustrated MP4 videos

The GitHub Pages workflow runs `scripts/generate_song_videos.py` after importing the 11 MP3s and 55 vocabulary images. It creates one 720p MP4 per topic with:
- A title card for the topic and song.
- The existing MP3 as the soundtrack.
- One English lyric line and Vietnamese translation per visual scene.
- The corresponding vocabulary illustration for each lyric line.
- Gentle Ken Burns zoom movement and a closing "Great job!" card.

Video output: `public/assets/music/videos/`  
Poster output: `public/assets/music/covers/`

The MP4 files are generated in the deployment artifact, not committed as large binary files to Git.
