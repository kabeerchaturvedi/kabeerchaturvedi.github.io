type Scene = {
  width: number;
  height: number;
  ratio: number;
  words: string[];
  smallWords: string[];
  /** Where the light is, from 0 to 1 across and down. */
  light: { x: number; y: number };
  progress: number;
  time: number;
  font: string;
};

// The grid's cell size, and how many cells are drawn each way from the middle.
const CELL = { x: 4.8, y: 2.5, z: 4.4 };
const REACH = { x: 4, y: 3, z: 2 };
const TEXT = 64;

const mod = (value: number, size: number) => ((value % size) + size) % size;
/** A steady "random" number from 0 to 1 for a place in the grid. */
const noise = (x: number, y: number, z: number) => mod(Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453, 1);

/** Draws words along the edges of a grid of boxes, seen at an angle and lit by one moving light. */
export function drawLattice(context: CanvasRenderingContext2D, scene: Scene) {
  const { width, height, ratio, words, smallWords, light, progress, time, font } = scene;
  context.clearRect(0, 0, width, height);
  context.font = `500 ${TEXT}px ${font}`;
  context.textBaseline = "alphabetic";

  const turn = -0.72 + progress * 0.24;
  const tilt = 0.5 - progress * 0.22;
  const widths = new Map([...words, ...smallWords].map((word) => [word, context.measureText(word).width / TEXT]));
  const [cosTurn, sinTurn, cosTilt, sinTilt] = [Math.cos(turn), Math.sin(turn), Math.cos(tilt), Math.sin(tilt)];
  const distance = 14;
  const zoom = Math.max(width * 0.8, height * 1.05);

  function project(x: number, y: number, z: number) {
    const across = x * cosTurn + z * sinTurn;
    const away = z * cosTurn - x * sinTurn;
    const down = y * cosTilt + away * sinTilt;
    const depth = away * cosTilt - y * sinTilt + distance;
    const scale = zoom / Math.max(depth, 0.1);
    return { x: width / 2 + across * scale, y: height / 2 + down * scale, depth };
  }
  const glow = (x: number, y: number) => {
    const reach = Math.max(width, height) * 0.34;
    return Math.exp(-(((x - light.x * width) ** 2 + (y - light.y * height) ** 2) / reach ** 2));
  };

  /** Draws one word lying along the given direction, from the given point. */
  function write(word: string, size: number, at: number[], along: number[], fade: number, cut: number) {
    const start = project(at[0], at[1], at[2]);
    if (start.depth < 3) return;
    const length = widths.get(word)! * size;
    const end = project(at[0] + along[0] * length, at[1], at[2] + along[1] * length);
    const top = project(at[0], at[1] - size, at[2]);
    // The second check skips words seen from behind, which would read backwards.
    if (end.depth < 3 || end.x - start.x < 4) return;
    if (Math.max(start.x, end.x) < 0 || Math.min(start.x, end.x) > width) return;
    if (Math.max(start.y, end.y) < 0 || Math.min(top.y, end.y - (start.y - top.y)) > height) return;

    // Far words sink into the dark, and the nearest ones fade before they fill the screen.
    const far = Math.max(0, 1 - Math.max(start.depth - 8, 0) / 14) ** 1.5;
    const near = Math.min(1, Math.max(0, (Math.min(start.depth, end.depth) - 5) / 3));
    const strength = fade * far * near;
    if (strength < 0.03) return;
    const textWidth = (length / size) * TEXT;
    context.setTransform(
      (ratio * (end.x - start.x)) / textWidth,
      (ratio * (end.y - start.y)) / textWidth,
      (ratio * (start.x - top.x)) / TEXT,
      (ratio * (start.y - top.y)) / TEXT,
      ratio * start.x,
      ratio * start.y,
    );
    // Part of each word is in shadow, with a hard edge, as if another box stood in front of the light.
    const paint = context.createLinearGradient(0, 0, textWidth, 0);
    const bright = (x: number, y: number) => Math.min(1, strength * (0.12 + 1.5 * glow(x, y)));
    const edge = Math.min(Math.max(cut, 0), 1);
    const [first, last] = [bright(start.x, start.y), bright(end.x, end.y)];
    const middle = first + (last - first) * edge;
    paint.addColorStop(0, `rgb(255 255 255 / ${first})`);
    paint.addColorStop(edge, `rgb(255 255 255 / ${middle})`);
    paint.addColorStop(edge, `rgb(255 255 255 / ${middle * 0.22})`);
    paint.addColorStop(1, `rgb(255 255 255 / ${last * 0.22})`);
    context.fillStyle = paint;
    context.fillText(word, 0, 0);
  }

  // The grid slides past without end: whole cells move the words on, the rest moves the drawing.
  const slide = progress * 2.4 + time * 0.06;
  const passed = Math.floor(slide);
  const rest = slide - passed;

  for (let k = REACH.z; k >= -REACH.z; k--) {
    for (let j = -REACH.y; j <= REACH.y; j++) {
      for (let i = -REACH.x; i <= REACH.x + 1; i++) {
        const [x, y, z] = [(i - rest) * CELL.x, j * CELL.y, k * CELL.z];
        const fade = Math.min(1, Math.max(0, REACH.x + 0.5 - Math.abs(i - rest)));
        const corner = project(x, y, z);
        const inView = corner.x > -width && corner.x < width * 2 && corner.y > -height && corner.y < height * 2;
        if (!inView || corner.depth < 3 || !fade) continue;

        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        const far = Math.max(0, 1 - Math.max(corner.depth - 7, 0) / 15);
        context.strokeStyle = `rgb(255 255 255 / ${fade * far * (0.05 + 0.3 * glow(corner.x, corner.y))})`;
        context.beginPath();
        for (const [toX, toY, toZ] of [[CELL.x, 0, 0], [0, CELL.y, 0], [0, 0, CELL.z]]) {
          const end = project(x + toX, y + toY, z + toZ);
          if (end.depth < 3) continue;
          context.moveTo(corner.x, corner.y);
          context.lineTo(end.x, end.y);
        }
        context.stroke();

        const place = i + passed;
        const cut = 0.75 + 0.6 * Math.sin(time * 0.35 + noise(place, j, k) * 6.3);
        write(words[mod(place + j * 3 + k * 2, words.length)], 0.82, [x + 0.2, y - 0.25, z], [1, 0], fade, cut);
        write(smallWords[mod(place + j + k, smallWords.length)], 0.6, [x, y - 0.25, z + CELL.z - 0.6], [0, -1], fade * 0.4, 1.4 - cut);
      }
    }
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}
