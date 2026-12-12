#!/usr/bin/env python3
"""Generate the 88 English pronunciation MP3s used by the Team Co Thuy app.

Voice is an offline eSpeak NG synthetic en-US female variant, slowed for preschool use.
This is not a human studio recording. Files are generated into public/assets/audio.
"""
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

TOPICS = [
    (1, ["School", "Teacher", "Friend", "Book", "Bag"],
     ["Hello, teacher!", "This is my school.", "I love my school."]),
    (2, ["Face", "Eyes", "Nose", "Hands", "Happy"],
     ["My name is", "I am happy.", "These are my eyes."]),
    (3, ["Mother", "Father", "Baby", "Grandma", "Grandpa"],
     ["This is my family.", "I love my mother.", "Hello, grandpa!"]),
    (4, ["Teacher", "Doctor", "Farmer", "Cook", "Police officer"],
     ["She is a teacher.", "He is a doctor.", "I want to be a teacher."]),
    (5, ["Cat", "Dog", "Bird", "Fish", "Elephant"],
     ["It is a cat.", "I see a dog.", "The bird can fly."]),
    (6, ["Tree", "Flower", "Leaf", "Apple", "Banana"],
     ["I see a flower.", "The tree is green.", "I like bananas."]),
    (7, ["Car", "Bus", "Bike", "Train", "Boat"],
     ["I go by bus.", "This is a car.", "Stop and look."]),
    (8, ["Peach blossom", "Apricot blossom", "Lucky money", "Banh chung", "Fireworks"],
     ["Happy New Year!", "I see peach blossoms.", "This is lucky money."]),
    (9, ["Sunny", "Rainy", "Windy", "Cloudy", "Rainbow"],
     ["It is sunny.", "It is rainy today.", "Look at the rainbow!"]),
    (10, ["Vietnam", "Flag", "Map", "River", "Uncle Ho"],
     ["I love Vietnam.", "This is our flag.", "Hello, Uncle Ho!"]),
    (11, ["Primary school", "Classroom", "Student", "Pencil", "Ruler"],
     ["This is my primary school.", "I have a pencil.", "I am a student."]),
]

def slug(text: str) -> str:
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", text.lower())).strip("-")

def run_voice(espeak: str, voice: str, text: str, wav: Path) -> bool:
    result = subprocess.run(
        [espeak, "-v", voice, "-s", "132", "-p", "68", "-a", "165", "-g", "2", "-w", str(wav), text],
        stdout=subprocess.PIPE, stderr=subprocess.PIPE
    )
    return result.returncode == 0 and wav.exists() and wav.stat().st_size > 1000

def main() -> None:
    espeak = shutil.which("espeak-ng") or shutil.which("espeak")
    lame = shutil.which("lame")
    if not espeak or not lame:
        raise SystemExit("Required audio tools are missing. Install espeak-ng and lame first.")

    root = Path("public/assets/audio")
    created = 0
    with tempfile.TemporaryDirectory() as temp_dir:
        temp = Path(temp_dir)
        for topic_id, words, phrases in TOPICS:
            for kind, texts in (("words", words), ("phrases", phrases)):
                for text in texts:
                    target_dir = root / f"topic-{topic_id}" / kind
                    target_dir.mkdir(parents=True, exist_ok=True)
                    target = target_dir / f"{slug(text)}.mp3"
                    wav = temp / f"topic-{topic_id}-{kind}-{slug(text)}.wav"
                    ok = run_voice(espeak, "en-us+f3", text, wav)
                    if not ok:
                        ok = run_voice(espeak, "en-us", text, wav)
                    if not ok:
                        raise RuntimeError(f"Could not synthesize: {text}")
                    subprocess.run(
                        [lame, "--silent", "-b", "64", "-m", "m", "-q", "5", str(wav), str(target)],
                        check=True
                    )
                    if target.stat().st_size < 1000:
                        raise RuntimeError(f"Generated audio is unexpectedly small: {target}")
                    created += 1

    if created != 88:
        raise RuntimeError(f"Expected 88 MP3 files, generated {created}")
    print(f"Generated {created} English pronunciation MP3 files in {root}.")

if __name__ == "__main__":
    main()
