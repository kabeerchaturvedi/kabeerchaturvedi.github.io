/** Side of one piece of the photo, in CSS pixels. */
const PIECE = 7;

// Every piece is one square point. The shader works out where it rests, and how far it still has to go.
const vertex = `
attribute vec2 cell;
uniform vec2 size;
uniform float piece, together;
varying vec2 rest;
varying float shown;

float random(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  rest = (cell + 0.5) * piece;
  float a = random(cell), b = random(cell + 7.0), c = random(cell + 19.0);

  // Pieces on the right, where the bike is, arrive first. The rest follow like a slipstream.
  float wait = (1.0 - rest.x / size.x) * 0.35 + a * 0.2;
  float t = clamp((together - wait) / 0.45, 0.0, 1.0);
  float left = pow(1.0 - t, 3.0);

  float angle = b * 6.2832 + left * 2.5;
  vec2 drift = vec2(cos(angle), sin(angle)) * (0.12 + c * 0.45) * size.y;
  drift.x -= (0.15 + a * 0.5) * size.x * 0.5;
  vec2 at = rest + drift * left;

  gl_Position = vec4(at / size * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
  gl_PointSize = t == 1.0 ? piece : piece * mix(1.0, 0.25 + c * 0.6, min(left * 1.6, 1.0));
  shown = smoothstep(0.0, 0.35, t + together * 0.25);
}`;

const fragment = `
precision highp float;
uniform sampler2D photo;
uniform vec2 size, scale, offset;
uniform float piece;
varying vec2 rest;
varying float shown;

void main() {
  vec2 at = (rest + (gl_PointCoord - 0.5) * piece) / size;
  gl_FragColor = vec4(texture2D(photo, at * scale + offset).rgb, 1.0) * shown;
}`;

/**
 * Prepares a canvas that draws the photo in pieces, lined up exactly with the <img> below it.
 * The returned function draws one frame: 0 is fully scattered, 1 is the finished photo.
 */
export function drawScatter(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const cell = gl.getAttribLocation(program, "cell");
  gl.enableVertexAttribArray(cell);
  gl.vertexAttribPointer(cell, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const together = uniform("together");
  let pieces = 0;
  let laidOutFor = "";

  function layOut(width: number, height: number, ratio: number) {
    canvas.width = width;
    canvas.height = height;
    gl!.viewport(0, 0, width, height);
    // Turning a phone can swap the photo for the other crop, so it is uploaded again here.
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB, gl!.RGB, gl!.UNSIGNED_BYTE, image);

    const piece = Math.round(PIECE * ratio);
    const columns = Math.ceil(width / piece);
    const rows = Math.ceil(height / piece);
    const cells = new Float32Array(columns * rows * 2);
    pieces = columns * rows;
    for (let i = 0; i < pieces; i++) {
      cells[i * 2] = i % columns;
      cells[i * 2 + 1] = Math.floor(i / columns);
    }
    gl!.bufferData(gl!.ARRAY_BUFFER, cells, gl!.STATIC_DRAW);

    // The same crop as object-fit: cover with the image's object-position.
    const zoom = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const scale = [width / (image.naturalWidth * zoom), height / (image.naturalHeight * zoom)];
    const position = getComputedStyle(image).objectPosition.split(" ").map((part) => parseFloat(part) / 100);
    gl!.uniform2f(uniform("size"), width, height);
    gl!.uniform1f(uniform("piece"), piece);
    gl!.uniform2f(uniform("scale"), scale[0], scale[1]);
    gl!.uniform2f(uniform("offset"), (1 - scale[0]) * position[0], (1 - scale[1]) * position[1]);
  }

  return (progress: number) => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    const layout = `${width} ${height} ${image.currentSrc}`;
    if (layout !== laidOutFor && image.complete) {
      layOut(width, height, ratio);
      laidOutFor = layout;
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(together, progress);
    gl.drawArrays(gl.POINTS, 0, pieces);
  };
}
