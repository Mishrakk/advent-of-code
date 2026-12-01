import assert from "assert";
import { getRlInterface } from "@shared/fileReader";

async function solvePartOne(filename: string) {
  console.log("Solving part one of file:", filename);

  const rl = getRlInterface(filename);
  const ids: Record<number, number>  = {};

  for await (const line of rl) {
    const id = parseInt(line);
    if (!ids[id] ) {
      ids[id] = 0;
    }
    ids[id]++;
  }
  const sortedIds = Object.entries(ids).sort((a, b) => b[1] - a[1]);
  return parseInt(sortedIds[0][0])*parseInt(sortedIds[1][0])*parseInt(sortedIds[2][0]);
}

async function solvePartTwo(filename: string) {
  console.log("Solving part two of file:", filename);

  const rl = getRlInterface(filename);
  const ids: Record<number, number>  = {};

  for await (const line of rl) {
    const id = parseInt(line);
    if (!ids[id] ) {
      ids[id] = 0;
    }
    ids[id]++;
  }
  const sortedIds = Object.entries(ids).sort((a, b) => a[1] - b[1]);
  return parseInt(sortedIds[0][0])*parseInt(sortedIds[1][0])*parseInt(sortedIds[2][0]);
}

export async function main() {
  console.log(`Hello from day1!`);
  const input1Part1Result = await solvePartOne("input1.txt");
  assert.strictEqual(input1Part1Result, 186276);
  const input2Part1Result = await solvePartOne("input2.txt");
  assert.strictEqual(input2Part1Result, 236505828);
  const input1Part2Result = await solvePartTwo("input1.txt");
  assert.strictEqual(input1Part2Result, 193050);
  const input2Part2Result = await solvePartTwo("input2.txt");
  assert.strictEqual(input2Part2Result, 275757876);
}
 