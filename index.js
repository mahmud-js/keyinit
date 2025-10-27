export function randomNumber(length = 6) {
  const max = Math.pow(10, length);
  const num = Math.floor(Math.random() * max).toString();
  return num.padStart(length, "0");
}