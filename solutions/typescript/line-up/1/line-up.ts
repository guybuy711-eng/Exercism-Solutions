export function format(name:string, number:number): string {
  const abs = Math.abs(number);
  const lastTwoDigits = abs % 100;
  const lastDigit = abs % 10;

  let suffix = "th";
  if (lastTwoDigits < 11 || lastTwoDigits > 13) {
    if (lastDigit === 1) {
      suffix = "st";
    } else if (lastDigit === 2) {
      suffix = "nd";
    } else if (lastDigit === 3) {
      suffix = "rd";
    }
  }

  return `${name}, you are the ${number}${suffix} customer we serve today. Thank you!`;
}

