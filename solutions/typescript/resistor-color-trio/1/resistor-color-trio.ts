const COLORS: readonly string[] = [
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

export function decodedResistorValue([band1, band2, band3]:[string, string, string]) {
  const [first, second, third] = [band1, band2, band3].map((color) =>
    COLORS.indexOf(color)
  );
  const value = (first * 10 + second) * 10 ** third;
  if (value >= 1_000_000_000) {
  return `${value / 1_000_000_000} gigaohms`;
  }
  if (value >= 1_000_000) {
    return `${value / 1_000_000} megaohms`;
  }
  if (value >= 1_000) {
    return `${value / 1_000} kiloohms`;
  }
  
  return `${value} ohms`;
}
