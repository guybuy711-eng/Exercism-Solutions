const DNA_TO_RNA: Record<string, string> = {
  G: "C",
  C: "G",
  T: "A",
  A: "U",
};
export function toRna(dna:string) {
  return dna.split("").map((nucleotide) => {
    const complement = DNA_TO_RNA[nucleotide];
    if (!complement) {
        throw new Error("Invalid input DNA.");
    }
    return complement;
  }).join("");
}
