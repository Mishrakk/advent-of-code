import assert from "assert";
import { getRlInterface } from "@shared/fileReader";

async function solvePartOne(filename: string) {
  console.log("Solving part one of file:", filename);

  const rl = getRlInterface(filename);
  let score = 0;

  for await (const line of rl) {
    const patternLength = getOptimalPatternLength(line);
    score += patternLength;
  }
  return score;
}

function validatePatternLength(barcode: string, patternLength: number) {
  const pattern = Array.from('.'.repeat(patternLength));
  for (let i = 0; i < barcode.length; i++) {
    const patternIndex = i % patternLength;
    const c = barcode[i];
    if (c == '?') {
      continue;
    }
    if (pattern[patternIndex] == '.') {
      pattern[patternIndex] = c;
    }
    if (pattern[patternIndex] != c) {
      return false;
    }
  }
  return true;
}

function getKnownLetters(line: string){
  const knownLettersMap: Record<string, number> = {};
  for (let c of line) {
    if (c != '?') {
      knownLettersMap[c] = 1;
    }
  }
  const knownLetters = Object.keys(knownLettersMap);
  return knownLetters;
}

function getOptimalPatternLength(line: string) {
  const knownLetters = getKnownLetters(line);
  if (knownLetters.length == 0 || knownLetters.length == 1) {
    return 1;
  }
  const barcode = line.replace(/\?+$/, "");

  const minPatternLength = knownLetters.length;
  const maxPatternLength = barcode.length;
  for (let length = minPatternLength; length < maxPatternLength; length++) {
    // if we find a valid pattern of given length, we return it, otherwise we return maxLength
    if (validatePatternLength(barcode, length)) {
      return length;
    }
  }
  return maxPatternLength;
}

async function solvePartTwo(filename: string) {
  console.log("Solving part two of file:", filename);

  const rl = getRlInterface(filename);
  let barcode = "";

  for await (const line of rl) {
    barcode += line;
  }
  const patternLength = getOptimalPatternLength(barcode);
  return patternLength;
}

export async function main() {
  console.log(`Hello from day4!`);
  const input1Part1Result = await solvePartOne("input1.txt");
  assert.strictEqual(input1Part1Result, 16);
  const input2Part1Result = await solvePartOne("input2.txt");
  assert.strictEqual(input2Part1Result, 7874);
  const input1Part2Result = await solvePartTwo("input2_1.txt");
  assert.strictEqual(input1Part2Result, 16);
  const input2Part2Result = await solvePartTwo("input2.txt");
  assert.strictEqual(input2Part2Result, 1772);
}
