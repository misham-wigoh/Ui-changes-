/**
 * A dotted world map built from a few coarse continent outlines. Longitude/latitude polygons are
 * sampled on a regular grid and every point that falls on land becomes one dot, so the map is
 * a single SVG path with no image asset.
 */

type Pt = [number, number]; // [longitude, latitude]

const NORTH_AMERICA: Pt[] = [
  [-168, 66], [-165, 60], [-150, 59], [-135, 55], [-125, 49], [-124, 40], [-117, 32], [-110, 23], [-105, 20],
  [-97, 16], [-92, 14], [-86, 11], [-82, 8], [-78, 8], [-80, 10], [-84, 15], [-88, 16], [-90, 21], [-87, 21],
  [-83, 29], [-82, 26], [-80, 25], [-80, 32], [-76, 35], [-72, 41], [-66, 44], [-60, 46], [-55, 50], [-60, 55],
  [-65, 60], [-75, 62], [-80, 52], [-90, 57], [-95, 60], [-93, 70], [-110, 68], [-125, 70], [-140, 70], [-155, 71],
  [-166, 68],
];
const GREENLAND: Pt[] = [[-55, 60], [-45, 60], [-20, 70], [-18, 80], [-40, 83], [-65, 80], [-70, 76], [-58, 68]];
const SOUTH_AMERICA: Pt[] = [
  [-78, 8], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-35, -5], [-35, -9], [-40, -20], [-48, -26], [-58, -35],
  [-65, -42], [-68, -52], [-72, -54], [-75, -45], [-72, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0], [-77, 4],
];
const EURASIA: Pt[] = [
  [-10, 36], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [10, 57], [5, 61], [15, 69], [25, 71], [40, 68],
  [60, 69], [70, 73], [100, 77], [115, 74], [140, 72], [160, 70], [180, 68], [180, 65], [170, 60], [160, 55],
  [155, 50], [142, 52], [140, 45], [130, 42], [125, 38], [122, 40], [120, 32], [122, 28], [118, 22], [108, 20],
  [106, 10], [100, 13], [103, 2], [98, 8], [98, 16], [92, 22], [88, 22], [80, 15], [77, 8], [73, 18], [68, 24],
  [62, 25], [57, 25], [56, 27], [50, 30], [48, 28], [51, 24], [56, 24], [59, 22], [52, 16], [43, 13], [35, 28],
  [34, 31], [36, 36], [28, 36], [26, 40], [20, 40], [15, 38], [10, 44], [3, 43], [-5, 36],
];
const AFRICA: Pt[] = [
  [-17, 21], [-10, 30], [-5, 36], [10, 37], [20, 32], [32, 31], [35, 28], [43, 13], [51, 12], [41, -2], [40, -15],
  [35, -24], [32, -29], [20, -35], [17, -30], [12, -17], [13, -6], [9, 3], [-8, 4], [-17, 14],
];
const AUSTRALIA: Pt[] = [
  [114, -22], [122, -17], [130, -12], [136, -12], [142, -11], [146, -19], [153, -26], [150, -37], [141, -38],
  [135, -34], [129, -32], [115, -34],
];
const BRITAIN: Pt[] = [[-6, 50], [1, 51], [-2, 57], [-5, 58]];
const JAPAN: Pt[] = [[130, 31], [136, 34], [142, 40], [141, 45], [139, 38], [132, 34]];
const INDONESIA: Pt[] = [[95, 4], [106, -6], [115, -8], [120, -9], [110, -2], [101, 2]];

const LAND: Pt[][] = [NORTH_AMERICA, GREENLAND, SOUTH_AMERICA, EURASIA, AFRICA, AUSTRALIA, BRITAIN, JAPAN, INDONESIA];

const inside = (poly: Pt[], x: number, y: number) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

/** Visible latitude band, in degrees. */
export const MAP_TOP = 80;
export const MAP_BOTTOM = -58;
export const MAP_VIEWBOX = `0 ${90 - MAP_TOP} 360 ${MAP_TOP - MAP_BOTTOM}`;

/** Longitude/latitude to SVG units. */
export const toXY = (lon: number, lat: number) => ({ x: lon + 180, y: 90 - lat });

/** Longitude/latitude to a percentage position inside the map box. */
export const toPercent = (lon: number, lat: number) => {
  const { x, y } = toXY(lon, lat);
  return { left: (x / 360) * 100, top: ((y - (90 - MAP_TOP)) / (MAP_TOP - MAP_BOTTOM)) * 100 };
};

const STEP = 2.4;

/** One path of zero-length segments; with round line caps each becomes a dot. */
export const DOTS_PATH = (() => {
  const parts: string[] = [];
  for (let lat = MAP_TOP; lat >= MAP_BOTTOM; lat -= STEP) {
    for (let lon = -180; lon <= 180; lon += STEP) {
      if (LAND.some((poly) => inside(poly, lon, lat))) {
        const { x, y } = toXY(lon, lat);
        parts.push(`M${x.toFixed(1)} ${y.toFixed(1)}h0`);
      }
    }
  }
  return parts.join("");
})();

/** Where the pins sit: the home city first, then the places it reaches. */
export const HOME = { lon: 80.3, lat: 13.1 };
export const PLACES = [
  { lon: -0.1, lat: 51.5 },
  { lon: -74, lat: 40.7 },
  { lon: 55.3, lat: 25.2 },
  { lon: 151, lat: -33.9 },
  { lon: -46.6, lat: -23.5 },
];
