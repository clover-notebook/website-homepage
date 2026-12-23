// Animated WebP files play like pictures: a page can't tell when one ends, and
// one that was shown before can go on from the middle. So this reads how long
// each file lasts, and starts it from a new address, which begins at the front.

/** Where an animated WebP keeps the duration of each frame. */
function* durations(view) {
  // After "RIFF", the size and "WEBP" come chunks: a name, a size and data.
  for (let at = 12; at + 8 <= view.byteLength; ) {
    const size = view.getUint32(at + 4, true);
    // "ANMF". Bytes 12 to 14 of a frame hold its duration, and 15 its flags.
    if (view.getUint32(at) === 0x414e4d46) yield at + 8 + 12;
    at += 8 + size + (size % 2);
  }
}

/** The length of an animated WebP in milliseconds. */
export function webpLength(buffer) {
  const view = new DataView(buffer);
  let length = 0;
  for (const at of durations(view))
    length += view.getUint32(at, true) & 0xffffff;
  return length;
}

/** A copy that plays at another speed. Its pictures stay the same. */
export function webpAtSpeed(buffer, speed) {
  const copy = buffer.slice(0);
  const view = new DataView(copy);
  for (const at of durations(view)) {
    const word = view.getUint32(at, true);
    const slower = Math.min(0xffffff, Math.round((word & 0xffffff) / speed));
    view.setUint32(at, ((word & 0xff000000) | slower) >>> 0, true);
  }
  return copy;
}

const files = new Map();
/** Downloads a clip once. Also useful shortly before it is needed. */
export function loadClip(file) {
  if (!files.has(file))
    files.set(
      file,
      fetch(file).then((answer) => {
        if (!answer.ok) throw new Error(`${file}: ${answer.status}`);
        return answer.arrayBuffer();
      }),
    );
  const clip = files.get(file);
  // Try again next time, for example once the connection is back.
  clip.catch(() => files.delete(file));
  return clip;
}

/** A new address for a clip at a speed, and how long it lasts there. */
export function startClip(buffer, speed) {
  const file = speed === 1 ? buffer : webpAtSpeed(buffer, speed);
  return {
    source: URL.createObjectURL(new Blob([file], { type: "image/webp" })),
    length: webpLength(file),
  };
}
