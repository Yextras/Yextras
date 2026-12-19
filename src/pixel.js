// Pixel art drawn in code: 9x9 icons, 5x7 block letters and the hero wordmark.
// In the icon grids "#" is a filled pixel.

export const PIXEL_ICONS = {
  home: ["....#....", "...#.#...", "..#...#..", ".#.....#.", "#.......#", ".#.....#.", ".#.###.#.", ".#.#.#.#.", ".###.###."],
  block: ["...###...", ".##...##.", "#.......#", "###...###", "#..###..#", "#...#...#", "#...#...#", ".##.#.##.", "...###..."],
  chat: [".#######.", "#.......#", "#.#.#.#.#", "#.......#", ".####.##.", "....#.#..", "....##...", "....#....", "........."],
  ghost: ["..#####..", ".#.....#.", "#.......#", "#..#.#..#", "#..#.#..#", "#.......#", "#.......#", "#...#...#", ".###.###."],
  gear: ["....#....", ".#.###.#.", "..#...#..", ".#.....#.", "##..#..##", ".#.....#.", "..#...#..", ".#.###.#.", "....#...."],
  copy: ["...######", "...#....#", "######..#", "#....#..#", "#....#..#", "#....####", "#....#...", "######...", "........."],
  out: ["...######", ".......##", "......#.#", ".....#..#", "....#...#", "...#.....", "..#......", ".#.......", "#........"],
  play: [".#######.", "#.......#", "#..#....#", "#..##...#", "#..###..#", "#..##...#", "#..#....#", "#.......#", ".#######."],
  user: ["...###...", "..#...#..", "..#...#..", "...###...", ".........", ".#######.", "#.......#", "#.......#", "#########"],
  check: [".........", ".........", "........#", ".......#.", "#.....#..", ".#...#...", "..#.#....", "...#.....", "........."],
  alert: ["....#....", "...#.#...", "...#.#...", "..#.#.#..", "..#.#.#..", ".#..#..#.", ".#.....#.", "#...#...#", "#########"],
  info: ["..#####..", ".#.....#.", "#...#...#", "#.......#", "#...#...#", "#...#...#", "#...#...#", ".#.....#.", "..#####.."],
  barrier: ["..#####..", ".#.....#.", "#.....#.#", "#....#..#", "#...#...#", "#..#....#", "#.#.....#", ".#.....#.", "..#####.."],
  sun: ["....#....", ".#.....#.", "...###...", "..#...#..", "#.#...#.#", "..#...#..", "...###...", ".#.....#.", "....#...."],
  moon: ["..####...", ".##......", "##.......", "##.......", "##.......", "##......#", ".##....##", "..######.", "........."],
  close: ["#.......#", ".#.....#.", "..#...#..", "...#.#...", "....#....", "...#.#...", "..#...#..", ".#.....#.", "#.......#"],
};

export function pixelPath(rows, offsetX = 0, offsetY = 0) {
  let d = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] !== "#") continue;
      let w = 1;
      while (row[x + w] === "#") w++;
      d += `M${x + offsetX} ${y + offsetY}h${w}v1h-${w}z`;
      x += w - 1;
    }
  });
  return d;
}

const ICON_PATHS = Object.fromEntries(
  Object.entries(PIXEL_ICONS).map(([name, rows]) => [name, pixelPath(rows)]),
);

export function icon(name, extraClass = "") {
  return `<svg class="px-icon ${extraClass}" viewBox="0 0 9 9" aria-hidden="true" focusable="false"><path d="${ICON_PATHS[name]}"/></svg>`;
}

// 6x8 block letters with two-block strokes for the wordmark.
export const GLYPHS = {
  Y: ["##..##", "##..##", "##..##", ".####.", "..##..", "..##..", "..##..", "..##.."],
  E: ["######", "######", "##....", "#####.", "#####.", "##....", "######", "######"],
  X: ["##..##", "##..##", ".####.", "..##..", "..##..", ".####.", "##..##", "##..##"],
  T: ["######", "######", "..##..", "..##..", "..##..", "..##..", "..##..", "..##.."],
  R: ["#####.", "######", "##..##", "######", "#####.", "##.##.", "##..##", "##..##"],
  A: [".####.", "######", "##..##", "##..##", "######", "######", "##..##", "##..##"],
  S: [".#####", "######", "##....", "#####.", ".#####", "....##", "######", "#####."],
};

// The hero wordmark: every block is its own rect so it can drop into place on load.
export function wordmarkSvg(text = "YEXTRAS") {
  const U = 10; // one block in SVG units
  const G = 0.4; // gap around each block
  const ROWS = 8;
  const cols = text.length * 7 - 1;
  let blocks = "";
  let bevel = "";
  [...text].forEach((ch, letter) => {
    GLYPHS[ch].forEach((row, y) => {
      [...row].forEach((cell, x) => {
        if (cell !== "#") return;
        const col = letter * 7 + x;
        const px = col * U + G;
        const py = y * U + G;
        const size = U - G * 2;
        const delay = col * 22 + (ROWS - 1 - y) * 16; // left to right, bottom row first, like building
        blocks += `<rect class="wm-b" x="${px}" y="${py}" width="${size}" height="${size}" style="--d:${delay}ms"/>`;
        bevel += `M${px} ${py}h${size}v${size}h-${size}z`;
      });
    });
  });
  const lip = 1.4;
  const inner = U - G * 2;
  return `
    <svg class="wordmark" viewBox="0 0 ${cols * U} ${ROWS * U}" role="img" aria-labelledby="wordmark-title">
      <title id="wordmark-title">Yextras</title>
      <defs>
        <linearGradient id="wm-fill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${ROWS * U}">
          <stop offset="0" class="wm-s1"/><stop offset=".5" class="wm-s2"/><stop offset="1" class="wm-s3"/>
        </linearGradient>
        <pattern id="wm-bevel" patternUnits="userSpaceOnUse" width="${U}" height="${U}">
          <path d="M${G} ${G}h${inner}v${lip}h-${inner - lip}v${inner - lip}h-${lip}z" fill="#fff" fill-opacity=".42"/>
          <path d="M${U - G} ${U - G}h-${inner}v-${lip}h${inner - lip}v-${inner - lip}h${lip}z" fill="#000" fill-opacity=".3"/>
        </pattern>
      </defs>
      <g fill="url(#wm-fill)">${blocks}</g>
      <path class="wm-bevel" d="${bevel}" fill="url(#wm-bevel)"/>
    </svg>`;
}

export function brandMarkSvg() {
  return `<svg class="brand-mark" viewBox="0 0 6 8" aria-hidden="true" focusable="false"><path d="${pixelPath(GLYPHS.Y)}"/></svg>`;
}
