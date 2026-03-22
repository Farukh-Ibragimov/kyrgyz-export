export const phoneMask = (value: string, code: string) => {
  const digits = value.replace(/\D/g, '');

  const codeDigits = code.replace(/\D/g, '');
  const number = digits.startsWith(codeDigits) ? digits.slice(codeDigits.length) : digits;

  const part1 = number.slice(0, 3);
  const part2 = number.slice(3, 6);
  const part3 = number.slice(6, 9);

  let formatted = `${code}`;
  if (part1) formatted += ` (${part1}`;
  if (part1.length === 3) formatted += `)`;
  if (part2) formatted += ` ${part2}`;
  if (part3) formatted += `-${part3}`;

  return formatted;
};
