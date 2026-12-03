import assert from "assert";
import { readFileTo2DArray } from "@shared/fileReader";

async function solvePartOne(filename: string) {
  console.log("Solving part one of file:", filename);

  const grid = readFileTo2DArray(filename);


  let score = 0;

  for (let i = 0; i < grid.length - 1; i++) {
    for (let j = 0; j < grid[i].length - 1; j++) {
      const cell = grid[i][j];
      if (cell === '#'){
        for (let d = 1; d + i < grid.length && d + j <grid[i].length; d++ ) {
          if (
             grid[i+d][j] == '#' &&
             grid[i][j+d] == '#' &&
             grid[i+d][j+d] == '#'
          ) {
            score++;
          }
        }
      }
    }
  }
  
  return score;
}

async function solvePartTwo(filename: string) {
  console.log("Solving part two of file:", filename);

  
  let score = 0;

  
  return score;
}

export async function main() {
  console.log(`Hello from day3!`);
  const input1Part1Result = await solvePartOne("input1.txt");
  assert.strictEqual(input1Part1Result, 5);
  const input2Part1Result = await solvePartOne("input2.txt");
  assert.strictEqual(input2Part1Result, 331);
  //const input1Part2Result = await solvePartTwo("input1.txt");
  //assert.strictEqual(input1Part2Result, 0);
  //const input2Part2Result = await solvePartTwo("input2.txt");
  //assert.strictEqual(input2Part2Result, 0);
}
