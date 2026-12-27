export class Matrix {
  private readonly grid: number[][];

  constructor(input: string) {
    this.grid = input
      .split(/\r?\n/)
      .map((line) => line.trim().split(/\s+/).map(Number));
  }

  get rows(): number[][] {
    return this.grid.map((row) => [...row]);
  }

  get columns(): number[][] {
    const colCount = this.grid[0]?.length ?? 0;
    return Array.from({ length: colCount }, (_, col) =>
      this.grid.map((row) => row[col])
    );
  }
}