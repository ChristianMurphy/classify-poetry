import { dictionary } from "cmu-pronouncing-dictionary";
import { parseLines } from "../utils/parseLines.js";

/** @param {string} line */
function rhyme(line) {
  const word = line
    .trimEnd()
    .match(/(?:^|\s)\p{P}*([a-z]+(?:'[a-z]+)*)\p{P}*$/u)?.[1];
  if (!word || !Object.prototype.hasOwnProperty.call(dictionary, word)) {
    return undefined;
  }

  const sounds = dictionary[word].split(" ");
  for (let i = sounds.length - 1; i >= 0; i--) {
    if (/[12]$/.test(sounds[i])) {
      return sounds.slice(i).join(" ").replace(/[012]/g, "");
    }
  }
  return undefined;
}

/**
 * @param {string} str
 * @returns {boolean}
 */
export function monorhyme(str) {
  const lines = parseLines(str).filter((line) => line.trim());
  if (lines.length < 2) return false;

  const first = rhyme(lines[0]);
  return (
    first !== undefined && lines.slice(1).every((line) => rhyme(line) === first)
  );
}
