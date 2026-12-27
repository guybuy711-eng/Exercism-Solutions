const MAX_NAMES = 26 * 26 * 1000;

export class Robot {
  private static readonly usedNames = new Set<string>();
  private currentName: string | undefined;
  
  constructor() {}

  public get name(): string {
    if (this.currentName === undefined) {
      this.currentName = this.generateUniqueName();
    }
    return this.currentName;
  }

  public resetName(): void {
    this.currentName = undefined;
  }

  public static releaseNames(): void {
    Robot.usedNames.clear();
  }
  
  private randomLetter(): string {
    const index = Math.floor(Math.random() * 26);
    return String.fromCharCode(65 + index); 
  }
  private randomDigits(): string {
    const value = Math.floor(Math.random() * 1000);
    return String(value).padStart(3, "0"); // '000'..'999'
  }
  
  private generateUniqueName(): string {
    if (Robot.usedNames.size >= MAX_NAMES) {
      throw new Error("No unique robot names available.");
    }
    let candidate: string;
    do {
      candidate = `${this.randomLetter()}${this.randomLetter()}${this.randomDigits()}`;
    } while (Robot.usedNames.has(candidate));

    Robot.usedNames.add(candidate);
    return candidate;
  }
}
