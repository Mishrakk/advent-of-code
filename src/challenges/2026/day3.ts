import assert from "assert";
import { readFileTo2DArray } from "@shared/fileReader";
import { checkIfInBounds } from "@shared/grid";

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
  //let it = 0;

  
  const grid = readFileTo2DArray(filename);


  let score = 0;

  for (let i = 0; i < grid.length - 1; i++) {
    for (let j = 0; j < grid[i].length - 1; j++) {
      const cell = grid[i][j];
      // we found top left corner of a square
      if (cell === '#'){
        // we look for a square, by searching for top right corner, calculating the vector 
        // and deriving from that vector remaining two corners.
        // This should hopefully let us find both grid-aligned and diagonal squares
        for (let i2 = i+1; i2 < grid.length; i2++){
          for (let j2 = j; j2 < grid[i2].length; j2++){
            if (i2 === i && j2 === j) {
              // this is the original corner
              continue;
            }
            const cell2 = grid[i2][j2];
            // this is top right corner
            if (cell2 == '#') {
              const dx = i2 - i;
              const dy = j2 - j;

              const bottomLeftPosition = {i: i-dy, j: j+dx};
              const bottomRightPosition = {i: i2-dy, j: j2+dx};
              //console.log(it++);

              // const bottomLeft = grid[i-dy][j+dx];
              // const bottomRight = grid[i2-dy][j2+dx];
              if (checkIfInBounds(grid, bottomLeftPosition) && checkIfInBounds(grid, bottomRightPosition) &&
               grid[i-dy][j+dx] === '#' && grid[i2-dy][j2+dx] === '#') {
                //console.log(`i: ${i}, j: ${j}, i2: ${i2}, j2: ${j2}`)
                score++;
              }
            }
          }
        }
      }
    }
  }
  
  return score;
}

export async function main() {
  console.log(`Hello from day3!`);
  const input1Part1Result = await solvePartOne("input1.txt");
  assert.strictEqual(input1Part1Result, 5);
  const input2Part1Result = await solvePartOne("input2.txt");
  assert.strictEqual(input2Part1Result, 331);
  const input1Part2Result = await solvePartTwo("input1.txt");
  assert.strictEqual(input1Part2Result, 6);
  const input1_2Part2Result = await solvePartTwo("input1_2.txt");
  assert.strictEqual(input1_2Part2Result, 6);
  const input1_3Part2Result = await solvePartTwo("input1_3.txt");
  assert.strictEqual(input1_3Part2Result, 5);
  const input1_4Part2Result = await solvePartTwo("input1_4.txt");
  assert.strictEqual(input1_4Part2Result, 196);
  const input2Part2Result = await solvePartTwo("input2.txt");
  assert.strictEqual(input2Part2Result, 0);
}
