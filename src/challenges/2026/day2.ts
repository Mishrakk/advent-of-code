import assert from "assert";
import { readFile } from "@shared/fileReader";

async function solvePartOne(filename: string) {
  console.log("Solving part one of file:", filename);

  const line = readFile(filename).trim();
  const processedPattern = getProcessedPattern();
  const program = 'r'+line;
  

  let score = 0;
  for (let i = 0; i < program.length-1; i++) {
    const key = `${program[i]}${program[i+1]}`;
    score += processedPattern[key];
  }

  return score;
}

async function solvePartTwo(filename: string) {
  console.log("Solving part two of file:", filename);

  let line = readFile(filename).trim();
  const rearranged = rearrangeProgramm(line);
  const processedPattern = getProcessedPattern();
  const program = 'r'+rearranged;

  let score = 0;
  for (let i = 0; i < program.length-1; i++) {
    const key = `${program[i]}${program[i+1]}`;
    score += processedPattern[key];
  }

  return score;
}

function rearrangeProgramm(originalProgram: string){
  const count: Record<string, number> = {};
  for (let i=0; i < originalProgram.length; i++) {
    const c = originalProgram[i];
    if (!count[c]) {
      count[c] = 0;
    }
    count[c]++;
  }
  const result = 'r'.repeat(count['r'])+'v'.repeat(count['v'])+'b'.repeat(count['b'])+'g'.repeat(count['g'])+'y'.repeat(count['y'])+'o'.repeat(count['o']);
  return result;
}

function getProcessedPattern(){
  const pattern = 'roygbv';
  const processed: Record<string, number> = {};
  for (let i = 0; i < pattern.length; i++) {
    for (let j = 1; j < pattern.length; j++){
      const first = pattern[i];
      const second = pattern[(i+j)%pattern.length];
      const key = `${first}${second}`;
      processed[key] = j;
    }
    const key = `${pattern[i]}${pattern[i]}`;
    processed[key] = pattern.length;
  }
  return processed;
}

export async function main() {
  console.log(`Hello from day2!`);
  const input1Part1Result = await solvePartOne("input1.txt");
  assert.strictEqual(input1Part1Result, 16);
  const input2Part1Result = await solvePartOne("input2.txt");
  assert.strictEqual(input2Part1Result, 3769);
  const input1Part2Result = await solvePartTwo("input1.txt");
  assert.strictEqual(input1Part2Result, 25);
  const input2Part2Result = await solvePartTwo("input2.txt");
  assert.strictEqual(input2Part2Result, 6175);
}
