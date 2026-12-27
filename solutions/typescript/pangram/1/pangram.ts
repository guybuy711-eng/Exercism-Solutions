const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("");
export function isPangram(sentence : string): boolean {
  const lower = sentence.toLowerCase();
  return ALPHABET.every((letter) => lower.includes(letter));
}
