#!/usr/bin/env python3
"""Build 11 illustrated song videos from the app's existing MP3 and WebP assets.

Each video contains a title card, one bilingual lyric card per sung line, gentle
Ken Burns motion, and the existing song MP3 as its soundtrack.
"""
from __future__ import annotations

import json
import math
import shutil
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path.cwd()
BOOK_PATH = ROOT / "scripts" / "songbook.json"
WIDTH, HEIGHT, FPS = 1280, 720, 24
BLUE = (2, 136, 209)
DARK_BLUE = (20, 85, 120)
MUTED = (88, 119, 139)
PALE = (225, 245, 254)
WHITE = (255, 255, 255)
YELLOW = (255, 211, 82)

FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
FONT_REGULAR = FONT_DIR / "DejaVuSans.ttf"
FONT_BOLD = FONT_DIR / "DejaVuSans-Bold.ttf"


def run(command: list[str]) -> None:
    result = subprocess.run(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if result.returncode:
        raise RuntimeError("Command failed:\n" + " ".join(command) + "\n" + result.stderr[-4000:])


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    path = FONT_BOLD if bold else FONT_REGULAR
    return ImageFont.truetype(str(path), size=size)


def text_width(draw: ImageDraw.ImageDraw, text: str, fnt: ImageFont.FreeTypeFont) -> int:
    box = draw.textbbox((0, 0), text, font=fnt)
    return box[2] - box[0]


def wrap_text(draw: ImageDraw.ImageDraw, text: str, fnt: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = word if not current else current + " " + word
        if text_width(draw, candidate, fnt) <= max_width or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def fitted_lines(draw: ImageDraw.ImageDraw, text: str, max_width: int, start_size: int, min_size: int = 30):
    for size in range(start_size, min_size - 1, -2):
        fnt = font(size, True)
        lines = wrap_text(draw, text, fnt, max_width)
        if len(lines) <= 3:
            return fnt, lines
    fnt = font(min_size, True)
    return fnt, wrap_text(draw, text, fnt, max_width)


def make_gradient() -> Image.Image:
    image = Image.new("RGB", (WIDTH, HEIGHT))
    pixels = image.load()
    top = (225, 245, 254)
    bottom = (247, 252, 255)
    for y in range(HEIGHT):
        t = y / max(1, HEIGHT - 1)
        color = tuple(int(top[i] * (1 - t) + bottom[i] * t) for i in range(3))
        for x in range(WIDTH):
            pixels[x, y] = color
    return image


def load_art(path: Path, size: tuple[int, int]) -> Image.Image:
    if not path.exists():
        raise FileNotFoundError(f"Missing vocabulary illustration: {path}")
    source = Image.open(path).convert("RGB")
    return ImageOps.contain(source, size, method=Image.Resampling.LANCZOS)


def paste_rounded(base: Image.Image, image: Image.Image, box: tuple[int, int, int, int], radius: int = 26) -> None:
    x, y, w, h = box
    fitted = ImageOps.contain(image, (w - 20, h - 20), method=Image.Resampling.LANCZOS)
    panel = Image.new("RGB", (w, h), WHITE)
    px = (w - fitted.width) // 2
    py = (h - fitted.height) // 2
    panel.paste(fitted, (px, py))
    mask = Image.new("L", (w, h), 0)
    md = ImageDraw.Draw(mask)
    md.rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, fill=255)
    base.paste(panel, (x, y), mask)


def render_card(song: dict, art_path: Path, english: str, vietnamese: str,
                line_number: int, total_lines: int, mode: str, out_path: Path) -> None:
    canvas = make_gradient()
    draw = ImageDraw.Draw(canvas)

    # Decorative sky-blue bubbles and stars.
    draw.ellipse((25, 80, 95, 150), fill=(199, 235, 251))
    draw.ellipse((1160, 540, 1255, 635), fill=(199, 235, 251))
    for x, y in [(1110, 70), (1200, 190), (80, 600), (1090, 640)]:
        draw.text((x, y), "★", font=font(28, True), fill=YELLOW)

    draw.rounded_rectangle((35, 28, 1245, 692), radius=34, fill=WHITE, outline=(190, 229, 247), width=3)
    draw.text((70, 48), "LÀM QUEN TIẾNG ANH CÙNG CÔ VÀ TRÒ", font=font(22, True), fill=BLUE)
    draw.text((875, 53), "LỚP 4 TUỔI B2 · TEAM CÔ THÚY", font=font(15, True), fill=MUTED)
    draw.line((70, 92, 1210, 92), fill=(220, 240, 250), width=2)

    topic = song["topicTitle"]
    draw.rounded_rectangle((75, 116, 390, 158), radius=18, fill=PALE)
    draw.text((94, 126), topic.upper(), font=font(17, True), fill=BLUE)

    art = load_art(art_path, (485, 390))
    paste_rounded(canvas, art, (78, 180, 485, 400), radius=30)

    right_x = 610
    if mode == "cover":
        draw.text((right_x, 188), "LET'S SING TOGETHER!", font=font(22, True), fill=BLUE)
        title_font, title_lines = fitted_lines(draw, song["title"], 540, 48, 34)
        y = 248
        for line in title_lines:
            draw.text((right_x, y), line, font=title_font, fill=DARK_BLUE)
            y += title_font.size + 12
        draw.text((right_x, y + 18), "Listen · Look · Sing · Move", font=font(24, True), fill=BLUE)
        draw.text((right_x, y + 74), "Nghe nhạc · Xem tranh · Hát theo · Vận động", font=font(19), fill=MUTED)
        draw.rounded_rectangle((right_x, 500, 1135, 558), radius=24, fill=(230, 248, 255))
        draw.text((right_x + 25, 517), "BÉ CÙNG CÔ KHÁM PHÁ TIẾNG ANH!", font=font(18, True), fill=BLUE)
    elif mode == "outro":
        draw.text((right_x, 205), "GREAT JOB!", font=font(56, True), fill=BLUE)
        draw.text((right_x, 300), "BÉ HÁT THẬT GIỎI!", font=font(36, True), fill=DARK_BLUE)
        draw.text((right_x, 385), "Let's sing again!", font=font(30, True), fill=BLUE)
        draw.text((right_x, 455), "Cùng nghe và hát lại nhé!", font=font(23), fill=MUTED)
        draw.text((right_x, 535), "★  ★  ★", font=font(42, True), fill=YELLOW)
    else:
        draw.text((right_x, 180), "SING ALONG · HÁT THEO", font=font(19, True), fill=BLUE)
        draw.text((right_x, 220), f"LINE {line_number:02d} / {total_lines:02d}", font=font(15, True), fill=MUTED)
        english_font, english_lines = fitted_lines(draw, english, 545, 43, 30)
        y = 285
        line_height = english_font.size + 14
        for line in english_lines:
            draw.text((right_x, y), line, font=english_font, fill=DARK_BLUE)
            y += line_height
        draw.line((right_x, 435, 1175, 435), fill=(220, 240, 250), width=2)
        vn_font, vn_lines = fitted_lines(draw, vietnamese, 545, 27, 21)
        y = 463
        for line in vn_lines:
            draw.text((right_x, y), line, font=vn_font, fill=MUTED)
            y += vn_font.size + 9
        draw.rounded_rectangle((right_x, 590, 1175, 642), radius=20, fill=PALE)
        draw.text((right_x + 20, 604), "LOOK AT THE PICTURE · NHÌN TRANH VÀ HÁT", font=font(14, True), fill=BLUE)

    draw.text((78, 650), "HELLO, LITTLE FRIENDS!  ♥", font=font(14, True), fill=BLUE)
    canvas.save(out_path, format="PNG", optimize=True)


def audio_duration(audio_path: Path) -> float:
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(audio_path)],
        stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, check=True
    )
    return float(result.stdout.strip())


def make_motion_segment(frame_path: Path, frames: int, output_path: Path) -> None:
    run([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-loop", "1", "-i", str(frame_path),
        "-vf", "zoompan=z='min(zoom+0.00035,1.045)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1280x720:fps=24,format=yuv420p",
        "-frames:v", str(frames), "-r", str(FPS), "-an",
        "-c:v", "libx264", "-preset", "ultrafast", "-crf", "27",
        "-pix_fmt", "yuv420p", str(output_path)
    ])


def main() -> None:
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise SystemExit("ffmpeg and ffprobe are required.")
    if not FONT_REGULAR.exists() or not FONT_BOLD.exists():
        raise SystemExit("DejaVu fonts are required for Vietnamese subtitles.")

    book = json.loads(BOOK_PATH.read_text(encoding="utf-8"))
    output_dir = ROOT / "public" / "assets" / "music" / "videos"
    covers_dir = ROOT / "public" / "assets" / "music" / "covers"
    output_dir.mkdir(parents=True, exist_ok=True)
    covers_dir.mkdir(parents=True, exist_ok=True)

    generated = []
    for song in book["songs"]:
        audio_path = ROOT / song["audioPath"]
        if not audio_path.exists():
            raise FileNotFoundError(f"Missing song MP3: {audio_path}")
        image_paths = [ROOT / word["image"] for word in song["words"]]
        for image_path in image_paths:
            if not image_path.exists():
                raise FileNotFoundError(f"Missing vocabulary image: {image_path}")

        duration = audio_duration(audio_path)
        total_frames = math.ceil(duration * FPS)
        cover_frames = min(round(2.5 * FPS), max(24, total_frames // 8))
        outro_frames = min(round(2.0 * FPS), max(24, total_frames // 10))
        remaining = total_frames - cover_frames - outro_frames
        line_count = len(song["lyrics"])
        base_frames, extra = divmod(remaining, line_count)
        line_frames = [base_frames + (1 if i < extra else 0) for i in range(line_count)]

        with tempfile.TemporaryDirectory(prefix=f"song-{song['topicId']:02d}-") as temp_name:
            temp = Path(temp_name)
            slide_specs = []

            cover_frame = temp / "cover.png"
            render_card(song, image_paths[0], "", "", 0, line_count, "cover", cover_frame)
            slide_specs.append((cover_frame, cover_frames))

            for index, lyric in enumerate(song["lyrics"]):
                image_index = song["lineImageIndexes"][index]
                frame = temp / f"line-{index + 1:02d}.png"
                render_card(
                    song, image_paths[image_index], lyric["english"], lyric["vietnamese"],
                    index + 1, line_count, "lyric", frame
                )
                slide_specs.append((frame, line_frames[index]))

            outro_frame = temp / "outro.png"
            render_card(song, image_paths[-1], "", "", line_count, line_count, "outro", outro_frame)
            slide_specs.append((outro_frame, outro_frames))

            segment_paths = []
            for index, (frame, frames) in enumerate(slide_specs):
                segment = temp / f"segment-{index:02d}.mp4"
                make_motion_segment(frame, frames, segment)
                segment_paths.append(segment)

            concat_file = temp / "segments.txt"
            concat_file.write_text(
                "".join("file '" + str(path).replace("'", "'\\''") + "'\n" for path in segment_paths),
                encoding="utf-8"
            )

            output_path = ROOT / song["videoPath"].replace("public/assets/", "public/assets/")
            output_path.parent.mkdir(parents=True, exist_ok=True)
            run([
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                "-f", "concat", "-safe", "0", "-i", str(concat_file),
                "-i", str(audio_path),
                "-map", "0:v:0", "-map", "1:a:0",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "128k",
                "-ar", "44100", "-shortest", "-movflags", "+faststart",
                str(output_path)
            ])

            poster_path = covers_dir / (output_path.stem + ".jpg")
            cover_image = Image.open(cover_frame).convert("RGB")
            cover_image.save(poster_path, format="JPEG", quality=88, optimize=True)
            generated.append((song["topicId"], output_path, output_path.stat().st_size))

    if len(generated) != 11:
        raise RuntimeError(f"Expected 11 videos, generated {len(generated)}")
    for topic_id, path, size in generated:
        print(f"TOPIC {topic_id:02d}: {path.relative_to(ROOT)} ({size:,} bytes)")
    print(f"SUCCESS: generated {len(generated)} illustrated song videos.")


if __name__ == "__main__":
    main()
