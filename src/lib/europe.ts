// The map beside the Consortium title: a field of dots in the shape of Europe, and where the countries sit.

// Europe, simplified: each shape is a list of "longitude,latitude"
const coast = [
  // the mainland, from the Black Sea round to the Arctic
  "31,46.5 29.6,45.2 28,43.5 27.9,42 29,41.2 26,40.8 23.8,40.7 22.6,40.4 23.3,39 24,37.7 22.8,37.9 23,36.5 21.7,36.8 21.2,38.2 20,39.7 19.4,41.5 18.5,42.4 16,43.5 14.5,45.2 13.6,45.7 12.4,45.4 12.3,44.4 13.6,43.5 16,41.9 18.4,40.1 17,40.5 16.6,38.9 16,38 15.7,39.9 14,40.7 12,41.7 10.5,42.9 10,44 8.9,44.4 7.5,43.8 5,43.3 3.1,43.2 3.2,41.9 0.9,41 -0.3,39.5 -0.7,37.7 -2,36.7 -5.4,36.1 -7,37.2 -9,37 -8.8,38.5 -9.5,38.8 -8.8,41.8 -9.3,43 -8,43.7 -4,43.4 -1.8,43.4 -1.2,45.5 -2.2,47.2 -4.7,48 -4.5,48.6 -1.5,48.7 -1.8,49.7 0.2,49.5 1.6,50.2 2.5,51 4,51.9 4.7,52.9 6.9,53.5 8.6,53.9 8.1,55.5 8.3,57 10.6,57.7 10.3,56.2 9.5,55.4 10.8,54.3 12.5,54.4 14.2,53.9 16.5,54.6 18.6,54.8 19.9,54.5 21.1,55.2 21,56.8 22.6,57.7 24.3,57.2 23.5,58.5 24.7,59.4 28,59.5 30.2,60 28,60.5 25,60.2 22.5,60 21.4,61.5 21.6,63.2 24.5,65 25,65.7 22,65.7 21,64.5 18,62.8 17.2,61 18.8,59.8 16.5,57.8 15.8,56.2 14.3,55.5 12.8,55.6 12.5,56.5 11.2,58.9 9.5,59 7,58 5.5,58.8 5,61 5.5,62.3 10,64 12.5,66 15,68 18,69.5 23,70.8 28,71 31,70",
  // Great Britain, Ireland, Sicily, Sardinia and Corsica
  "-5.7,50 -3,50.7 1.4,51.2 1.7,52.7 0.2,53 0,53.7 -1.5,55 -2.5,56 -1.8,57.6 -4,57.7 -3,58.6 -5,58.6 -5.8,57.3 -5,55.8 -4.9,54.8 -3,54.9 -3,53.4 -4.6,53.3 -4,52.5 -5.2,51.8 -3,51.5 -5.7,50",
  "-6,52.2 -10,51.6 -9.8,53.5 -10,54.2 -8,55.3 -5.8,54.8 -6.2,53.3 -6,52.2",
  "12.4,38 15.6,38.2 15.1,36.7 12.4,38",
  "8.2,40.9 9.7,40.5 9.5,39.1 8.4,39 8.2,40.9",
  "9.4,43 9.4,41.4 8.6,42.3 9.4,43",
];
const project = (point: string) => {
  const [lon, lat] = point.split(",").map(Number);
  // wider than a true projection, so the map is closer to a square than to a column
  return [14 + (lon + 11) * 5.1, 4 + (69 - lat) * 5.1].map((v) => Math.round(v * 10) / 10);
};
// drawn as a field of dots: every point of a regular grid that falls on land, fading towards the edges
const land = coast.map((shape) => shape.split(" ").map(project));
const inside = (x: number, y: number, shape: number[][]) =>
  shape.reduce((odd, [x1, y1], i) => {
    const [x2, y2] = shape[(i + 1) % shape.length];
    return y1 > y !== y2 > y && x < x1 + ((y - y1) / (y2 - y1)) * (x2 - x1) ? !odd : odd;
  }, false);
export const dots = ["", "", ""];
for (let row = 0, y = 4; y < 178; row++, y += 4.6) {
  for (let x = 12 + (row % 2) * 2.65; x < 238; x += 5.3) {
    if (!land.some((shape) => inside(x, y, shape))) continue;
    const far = Math.hypot((x - 110) / 1.3, y - 105);
    dots[far < 55 ? 0 : far < 78 ? 1 : 2] += `M${x.toFixed(1)} ${y.toFixed(1)}h.01`;
  }
}
// the twelve countries of the consortium: the coordinator's first, then PT UK FR BE NL DE IT SK PL SE FI
export const [home, ...countries] = ["-3.8,42.6", "-8.2,39.8", "-1.6,52.6", "2.4,47", "4.5,50.6", "5.6,52.4", "10.2,51", "12.6,42.8", "19.3,48.7", "19.2,52.3", "15,60.2", "26,62.5"].map(project);
