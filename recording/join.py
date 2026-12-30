"""Makes the clips for the website out of the pictures of record.js.

python3 recording/join.py folder-of-pictures [name…]

Needs Pillow. Each clip becomes site/media/name.webp and name-light.webp, with a
still picture of each, and what the camera does goes in site/cameras.js.
"""

import json
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, _webp

media = Path(__file__).parent.parent / "site" / "media"
cameras = media.parent / "cameras.js"
still_size = (1120, 700)
# The jade of the brand, which shows on dark and on light.
ring_color = (0, 178, 127)
ring_time = 480
# How long a picture has to stay almost the same before it is drawn as a whole.
rest_time = 280


def pointer(scale):
    """The arrow of the mouse, drawn large and made small for smooth edges."""
    fine = 8
    points = [(0, 0), (0, 17), (4, 13.4), (6.6, 19.4), (9.4, 18.2), (6.9, 12.4), (12.2, 12.4)]
    shape = [((x + 2) * scale * fine, (y + 2) * scale * fine) for x, y in points]
    image = Image.new("RGBA", (round(17 * scale * fine), round(24 * scale * fine)))
    draw = ImageDraw.Draw(image)
    draw.line(shape + shape[:2], fill="black", width=round(2.4 * scale * fine), joint="curve")
    draw.polygon(shape, fill="white")
    size = (image.width // fine, image.height // fine)
    return image.resize(size, Image.Resampling.LANCZOS)


def ring(image, click, passed, scale):
    """A circle that spreads from a click and fades, so that nobody misses it."""
    part = passed / ring_time
    if not 0 <= part < 1:
        return
    fine = 4
    radius = (5 + 13 * (1 - (1 - part) ** 2)) * scale
    side = round(2 * radius + 4 * scale)
    layer = Image.new("L", (side * fine, side * fine))
    edge = 2 * scale * fine
    strength = round(255 * (1 - part) * 0.9)
    draw = ImageDraw.Draw(layer)
    draw.ellipse((edge, edge, side * fine - edge, side * fine - edge), fill=strength // 4, outline=strength, width=round(edge))
    mask = layer.resize((side, side), Image.Resampling.LANCZOS)
    place = [round(click[axis] * scale - side / 2) for axis in "xy"]
    image.paste(ring_color, (*place, place[0] + side, place[1] + side), mask)


def view_at(camera, time):
    """What the camera shows at the end of the clip, or at a moment it rests."""
    return [view for view in camera if view["at"] <= time][-1]


def animation(frames, durations):
    """An animated WebP.

    A picture may be rough while a large part of the window moves. WebP then
    only draws what changes enough, so traces of the pictures before would stay,
    which shows once the camera is close. A whole picture after each movement
    removes them, also after a small one such as a list that fades. Pillow can't do this in one file,
    so each part is a file of its own, and their pictures are put together.
    """
    parts, moved, stirred, calm = [], True, False, 0
    for index, (frame, duration) in enumerate(zip(frames, durations)):
        moves = duration < 100 and changed(frames, index) and changed(frames, index + 1)
        stirs = duration < 100 and changed(frames, index, 0.008)
        calm = 0 if stirs else calm + duration
        if not moves and (moved or stirred and calm >= rest_time):
            parts.append([])
            stirred = stirs
        parts[-1].append((frame, duration, 8 if moves else 78))
        moved, stirred = moves, stirred or stirs
    pictures = [picture for part in parts for picture in encoded(part)]
    width, height = [(side - 1).to_bytes(3, "little") for side in frames[0].size]
    # Animated, and with transparency: a picture leaves out what stays the same.
    kind = b"\x12\0\0\0"
    body = chunk(b"VP8X", kind + width + height) + chunk(b"ANIM", bytes(6))
    return chunk(b"RIFF", b"WEBP" + body + b"".join(pictures))


def encoded(part):
    """The pictures of one part, the first one whole."""
    # One picture alone would not become an animation, and WebP joins pictures that
    # look the same. So another one follows, which is left out afterwards.
    part = [*part, (ImageChops.invert(part[-1][0]), 1, 8)]
    size = part[0][0].size
    # The two large numbers prevent more whole pictures.
    encoder = _webp.WebPAnimEncoder(size, 0, 0, False, 10**6, 10**6 + 1, False, False)
    time = 0
    for frame, duration, quality in part:
        encoder.add(frame.convert("RGBA").getim(), time, False, quality, 100, 4)
        time += duration
    encoder.add(None, time, False, 0, 100, 0)
    file = encoder.assemble("", b"", b"")
    pictures, place = [], 12
    while place < len(file):
        length = int.from_bytes(file[place + 4 : place + 8], "little")
        end = place + 8 + length + length % 2
        if file[place : place + 4] == b"ANMF":
            pictures.append(file[place:end])
        place = end
    return pictures[:-1]


def chunk(name, content):
    """A part of a WebP file: its name, its length and an even number of bytes."""
    return name + len(content).to_bytes(4, "little") + content + b"\0" * (len(content) % 2)


def changed(frames, index, part=0.04):
    """Whether a large part of the window differs from the picture before."""
    if not 0 < index < len(frames):
        return False
    difference = ImageChops.difference(frames[index - 1], frames[index]).convert("L")
    small = difference.point(lambda value: 255 if value > 8 else 0).reduce(8)
    return sum(small.histogram()[8:]) > small.width * small.height * part


def join(folder):
    clip = json.loads((folder / "clip.json").read_text())
    name = folder.name.removesuffix("-dark")
    frames, durations = [], []
    for index, frame in enumerate(clip["frames"]):
        image = Image.open(folder / frame["name"]).convert("RGB")
        scale = image.width / clip["size"]["width"]
        for click in clip["clicks"]:
            ring(image, click, index * clip["step"] - click["at"], scale)
        arrow = pointer(scale)
        place = [round((frame[side] - 2) * scale) for side in "xy"]
        image.paste(arrow, place, arrow)
        if frames and not ImageChops.difference(frames[-1], image).getbbox():
            durations[-1] += clip["step"]
        else:
            frames.append(image)
            durations.append(clip["step"])
    file = media / f"{name}.webp"
    file.write_bytes(animation(frames, durations))
    view = view_at(clip["camera"], clip["length"])
    width = image.width / view["zoom"]
    height = image.height / view["zoom"]
    # At an edge, rounding can put the view a hair outside of the picture.
    left = min(max(view["x"] * scale - width / 2, 0), image.width - width)
    top = min(max(view["y"] * scale - height / 2, 0), image.height - height)
    box = (left, top, min(left + width, image.width), min(top + height, image.height))
    image.resize(still_size, Image.Resampling.LANCZOS, box=box).save(media / f"{name}-still.webp", quality=80, method=6)
    size = file.stat().st_size // 1024
    return name, clip, f"{name}: {len(frames)} pictures, {clip['length'] / 1000} s, {size} KB"


def path_of(clip):
    """Where the camera is, in parts of the window, and when, in milliseconds."""
    width, height = clip["size"]["width"], clip["size"]["height"]
    return [
        [view["at"], round(view["zoom"], 3), round(view["x"] / width, 4), round(view["y"] / height, 4)]
        for view in clip["camera"]
    ]


if __name__ == "__main__":
    source, *names = sys.argv[1:]
    folders = [
        folder
        for folder in sorted(Path(source).iterdir())
        if (folder / "clip.json").exists()
        and (not names or folder.name.rsplit("-", 1)[0] in names)
    ]
    text = cameras.read_text() if cameras.exists() else "= {};"
    paths = json.loads(text[text.index("= ") + 2 :].rstrip().rstrip(";"))
    lengths = {}
    with ProcessPoolExecutor() as pool:
        for name, clip, result in pool.map(join, folders):
            print(result)
            name = name.removesuffix("-light")
            if lengths.setdefault(name, clip["length"]) != clip["length"]:
                sys.exit(f"{name} is not equally long in both themes")
            paths[name] = path_of(clip)
    lines = [f"  {json.dumps(name)}: {json.dumps(paths[name])}" for name in sorted(paths)]
    cameras.write_text(
        "// Written by recording/join.py: what the camera shows of each clip. Each step is\n"
        "// a time in milliseconds, how close it is, and the middle of the view.\n"
        "export const cameras = {\n" + ",\n".join(lines) + "\n};\n"
    )
