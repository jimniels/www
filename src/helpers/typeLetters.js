export default function typeLetters(text, offset = 0) {
  return Array.from(text, (letter, i) =>
    `<span class="job-letter" style="--i: ${offset + i}">${letter}</span>`
  ).join("");
}
