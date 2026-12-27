export function score(x: number, y: number): number {
    const distSq = x * x + y * y;
    if (distSq <= 1) {
      return 10;
    } else if (distSq <= 25) {
      return 5;
    } else if (distSq <= 100) {
      return 1;
    }
    return 0;
}
