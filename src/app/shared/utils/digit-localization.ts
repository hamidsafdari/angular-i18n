export function localizeDigits(text: string, locale: string): string {
  if (!text) return '';

  const formatter = new Intl.NumberFormat(locale, {useGrouping: false});
  const localizedDigits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => formatter.format(d));

  if (localizedDigits[0] === '0') return text;

  return text.replace(/\d/g, (digit) => localizedDigits[parseInt(digit, 10)]);
}
