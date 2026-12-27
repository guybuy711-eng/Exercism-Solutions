export function hey(message: string): string {
  const trimmed = message.trim();
  const isSilence = trimmed.length === 0;
  const isYelling = /[A-Z]/.test(trimmed) && !/[a-z]/.test(trimmed);
  const isQuestion = trimmed.endsWith("?");
  
  if (isSilence) {
    return "Fine. Be that way!";
  } else if (isYelling && isQuestion) {
    return "Calm down, I know what I'm doing!";
  } else if (isYelling) {
    return "Whoa, chill out!";
  } else if (isQuestion) {
    return "Sure.";
  } else {
    return "Whatever.";
  }
}
