import assert from "assert";
import { readFile } from "@shared/fileReader";

async function solvePartOne(filename: string) {
  console.log("Solving part one of file:", filename);

  const file = readFile(filename);
  const operations = file.trim().substring(1, file.length - 1).split('] [');
  console.log(operations);
  let possibleValues: Record<number, boolean> = {
    0: true
  };
  
  for (let i = 0; i < 3; i++) {
    const newValues: Record<number, boolean> = {};
    for (const operation of operations) {
      Object.keys(possibleValues).forEach( v => {
        const value = parseInt(v);
        const newValue = evaluateOperation(value, operation);
        console.log(`${value}, ${operation}, ${newValue}`);
        newValues[newValue] = true;
      });
    }
    Object.keys(newValues).forEach( v => {
      possibleValues[parseInt(v)] = true;
    });
    console.log(`After ${i} iteration:`);
    console.log(possibleValues);
  }

  let score = 0;
  Object.keys(possibleValues).forEach(v => score+=parseInt(v));
  return score;
}

function evaluateOperation(result: number, operation: string) {
  if (operation.match(/^\d$/)) {
    return result * 10 + parseInt(operation);
  } else if (operation.match(/\*\d/)) {
    return result * parseInt(operation[1]);
  } else if (operation.match(/\/\d/)) {
    return Math.floor(result / parseInt(operation[1]));
  } else if (operation.match(/\d->\d/)) {
    const a = operation[0];
    const b = operation[3];
    const newResult = result.toString().replaceAll(a, b);
    return parseInt(newResult);
  } else if (operation == 'oct') {
    return parseInt(result.toString(8));
  } else if (operation == 'bksp') {
    if (result < 10) {
      return 0;
    }
    const original = result.toString();
    return parseInt(result.toString().substring(0, original.length - 1));
  } else {
    throw new Error('Unknown operation');
  }
}

async function solvePartTwo(filename: string) {
  console.log("Solving part two of file:", filename);

  const file = readFile(filename);
  let score = 0;
  return score;
}

export async function main() {
  console.log(`Hello from day5!`);
  const input1Part1Result = await solvePartOne("input1.txt");
  assert.strictEqual(input1Part1Result, 4268);
  const input2Part1Result = await solvePartOne("input2.txt");
  assert.strictEqual(input2Part1Result, 26904);
  //const input1Part2Result = await solvePartTwo("input1.txt");
  //assert.strictEqual(input1Part2Result, 0);
  //const input2Part2Result = await solvePartTwo("input2.txt");
  //assert.strictEqual(input2Part2Result, 0);
}
