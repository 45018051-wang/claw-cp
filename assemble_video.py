"""
Assemble captured screenshots + audio MP3s into a video using moviepy.
"""
import os
from moviepy import ImageClip, AudioFileClip, concatenate_videoclips

BASE     = r"C:\Users\IT\.openclaw\workspace-agent-2\my-video\presentation"
CAPTURED = os.path.join(BASE, "captured")
AUDIO    = os.path.join(BASE, "dist", "audio")
OUT_MP4  = os.path.join(BASE, "output.mp4")
FPS      = 1

chapters = [
    ("01-coldopen",    3),
    ("02-what-is",     3),
    ("03-zero-setup",  3),
    ("04-chat",        3),
    ("05-channels",    2),
    ("06-skills",      2),
    ("07-cron",        2),
    ("08-theme-proxy", 2),
    ("09-tech",        3),
    ("10-closing",     2),
]

W, H = 1920, 1080
TEMPLATE_IMG = os.path.join(CAPTURED, "step_{:02d}.png")

clips = []
global_idx = 0

for ch_id, step_count in chapters:
    for step in range(step_count):
        img_path = TEMPLATE_IMG.format(global_idx)
        if not os.path.exists(img_path):
            print(f"Missing: {img_path}")
            global_idx += 1
            continue

        audio_path = os.path.join(AUDIO, ch_id, f"{step + 1}.mp3")
        audio_clip = None
        duration   = 3.0

        if os.path.exists(audio_path):
            audio_clip = AudioFileClip(audio_path)
            duration   = audio_clip.duration
            print(f"  [{global_idx:02d}] {ch_id}/{step}: {duration:.1f}s (audio)")
        else:
            print(f"  [{global_idx:02d}] {ch_id}/{step}: {duration:.1f}s (silent)")

        # Resize so height fills 1080, then crop to 1920x1080 centered
        img = (
            ImageClip(img_path)
            .resized(height=H)
            .cropped(width=W, height=H, x_center=W/2, y_center=H/2)
            .with_duration(duration)
        )
        if audio_clip:
            img = img.with_audio(audio_clip)

        clips.append(img)
        global_idx += 1

print(f"\nTotal clips: {len(clips)}")
if not clips:
    print("No clips! Aborting.")
    exit(1)

print("Concatenating...")
video = concatenate_videoclips(clips, method="compose")
video = video.with_fps(FPS)

print(f"Writing {OUT_MP4} ...")
video.write_videofile(OUT_MP4, codec="libx264", audio_codec="aac",
                     bitrate="8000k", threads=4, logger="bar")
print("Done!")
