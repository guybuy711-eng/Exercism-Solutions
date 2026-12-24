const EARTH_YEAR_IN_SECONDS = 31_557_600;

const ORBITAL_PERIODS = {
  mercury: 0.2408467,
  venus: 0.61519726,
  earth: 1.0,
  mars: 1.8808158,
  jupiter: 11.862615,
  saturn: 29.447498,
  uranus: 84.016846,
  neptune: 164.79132,
} as const satisfies Record<string, number>;

type Planet = keyof typeof ORBITAL_PERIODS;
export function age(planet: Planet, seconds: number): number {
  const planetYearInSeconds = EARTH_YEAR_IN_SECONDS * ORBITAL_PERIODS[planet];
  return Number((seconds/ planetYearInSeconds).toFixed(2));
}
