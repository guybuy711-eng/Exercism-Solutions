const COLORS = [
  "black",
  "brown",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "violet",
  "grey",
  "white",
] as const;

type Color = (typeof COLORS)[number];

export function decodedValue([band1, band2]: [Color, Color]) {
  const [first, second] = [band1, band2].map((color) => COLORS.indexOf(color));
  return first * 10 + second;
}
