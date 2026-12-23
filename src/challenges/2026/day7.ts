import assert from "assert";
import { getRlInterface } from "@shared/fileReader";

type Location = {
  clue: string,
  position?: {i: number, j: number}
}

type Locations = Record<string, Location>;

async function solvePartOne(filename: string) {
  console.log("Solving part one of file:", filename);

  const rl = getRlInterface(filename);
  const locations: Record<string, Location> = {}

  for await (const line of rl) {
    const [_, location, clue] = line.match(/(\w+) is (.+)/)!;
    
    
    const result: Location = {
      clue: clue
    }
    if (clue.match(/at \d+,\d+/)) {
      const [_, pos_i, pos_j] = clue.match(/at (\d+),(\d+)/)!;
      result.position = {i: parseInt(pos_i), j: parseInt(pos_j)};
    }
    locations[location] = result;
  }
  const position = getPosition(locations, 'SHOVEL');
  console.log(position);
  console.log(locations);
  return `${position.i},${position.j}`;
}

function getPosition(locations: Locations, key: string): {i: number, j: number} {
  const location = locations[key];
  if (location.position !== undefined) {
    return location.position;
  } else if (location.clue.match(/^[+-]\d+,[+-]\d+ from \w+$/)) {
    const [_, delta_i, delta_j, sourceKey] = location.clue.match(/^([+-]\d+),([+-]\d+) from (\w+)$/)!;
    const sourceLocation = getPosition(locations, sourceKey);
    const position = {i: sourceLocation.i + parseInt(delta_i), j: sourceLocation.j + parseInt(delta_j)};
    locations[key].position = position;
    return position;
  } else if (location.clue.match(/^between \w+ and \w+$/)) {
    const [_, leftKey, rightKey] = location.clue.match(/^between (\w+) and (\w+)$/)!;
    const leftPosition = getPosition(locations, leftKey);
    const rightPosition = getPosition(locations, rightKey);
    const position = {i: leftPosition.i + (rightPosition.i - leftPosition.i)/2, j: leftPosition.j + (rightPosition.j - leftPosition.j)/2};
    locations[key].position = position;
    return position;
  } else {
    throw new Error(`Unknown location ${key}`);
  }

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
  console.log(`Hello from day7!`);
  const input1Part1Result = await solvePartOne("input1.txt");
  assert.strictEqual(input1Part1Result, '10185,13797');
  const input2Part1Result = await solvePartOne("input2.txt");
  assert.strictEqual(input2Part1Result, '17803,19883');
  //const input1Part2Result = await solvePartTwo("input1.txt");
  //assert.strictEqual(input1Part2Result, 0);
  //const input2Part2Result = await solvePartTwo("input2.txt");
  //assert.strictEqual(input2Part2Result, 0);
}
