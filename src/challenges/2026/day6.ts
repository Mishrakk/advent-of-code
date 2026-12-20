import assert from "assert";
import { getRlInterface } from "@shared/fileReader";
import { printGrid } from "@shared/grid";

async function solvePartOne(filename: string) {
  console.log("Solving part one of file:", filename);

  const rl = getRlInterface(filename);
  const lights: Record<string, string[]> = {};

  for await (const line of rl) {
    const [first, second] = line.split('-');
    if (!lights[first]) {
      lights[first] = [];
    }
    const rest = second.split(',');
    for (const r of rest) {
      if(!lights[first].includes(r)) {
        lights[first].push(r);
      }

      if(!lights[r]) {
        lights[r] = [];
      }
      if(!lights[r].includes(first)) {
        lights[r].push(first);
      }
    }
  }
  const maxNumber = Object.keys(lights).length;
  const squareSize = Math.sqrt(maxNumber);
  const grid = Array.from(Array(squareSize), () => new Array(squareSize).fill('.'));
  const middleIndex = (squareSize - 1) / 2;

  const topLeftCorner = Object.entries(lights).find( ([id, val]) => val.length == 2)![0];
  grid[0][0] = topLeftCorner;
  const placed: Record<string, boolean> = {};
  placed[topLeftCorner] = true;
  
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid.length; j++) {
      let toPlace = '';
      if (i == 0 && j == 0) {
        continue;
      } else if(i == 0) {
        const neighbors = lights[grid[i][j - 1]];
        if (!neighbors) {
          debugger;
        }
        toPlace = neighbors.find(v => !placed[v] && lights[v].length < 4)!;
      } else if(j == 0) {
        const neighbors = lights[grid[i-1][j]];
        if (!neighbors) {
          debugger;
        }
        toPlace = neighbors.find(v => !placed[v] && lights[v].length < 4)!;
      } else {
        const neighbors1 = lights[grid[i][j-1]];
        const neighbors2 = lights[grid[i-1][j]];
        const intersection = neighbors1.filter(value => neighbors2.includes(value));
        toPlace = intersection.find(v => !placed[v])!;
      }
      if (!toPlace) {
        debugger;
      }
      grid[i][j] = toPlace;
      placed[toPlace] = true;

    }
  }
  printGrid(grid);

  return parseInt(grid[middleIndex][middleIndex]);
}

async function solvePartTwo(filename: string) {
  console.log("Solving part two of file:", filename);

  const rl = getRlInterface(filename);
  let score = 0;

  for await (const line of rl) {
  }
  return score;
}

export async function main() {
  console.log(`Hello from day6!`);
  const input1Part1Result = await solvePartOne("input1.txt");
  assert.strictEqual(input1Part1Result, 6);
  const input2Part1Result = await solvePartOne("input2.txt");
  assert.strictEqual(input2Part1Result, 700);
  //const input1Part2Result = await solvePartTwo("input1.txt");
  //assert.strictEqual(input1Part2Result, 0);
  //const input2Part2Result = await solvePartTwo("input2.txt");
  //assert.strictEqual(input2Part2Result, 0);
}
