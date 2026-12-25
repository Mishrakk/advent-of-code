import assert from "assert";
import { getRlInterface } from "@shared/fileReader";

type Position = {
  i: number,
  j: number,
}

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

type FromClue = {
  type: 'from',
  left: string,
  right: string,
  di: number,
  dj: number
}

type BetweenClue = {
  type: 'between',
  left: string,
  right: string,
  middle: string
}

type Clue = FromClue | BetweenClue;

function getRedHerrings(locations: Record<string, Position>, toSolve: Clue[]) {
  const occurence: Record<string, number> = {};
  for (const clue of toSolve) {
    if(!occurence[clue.left]){
      occurence[clue.left] = 0;
    }
    occurence[clue.left]++;
    if(!occurence[clue.right]){
      occurence[clue.right] = 0;
    }
    occurence[clue.right]++;

    if (clue.type == 'between') {
      if(!occurence[clue.middle]){
        occurence[clue.middle] = 0;
      }
      occurence[clue.middle]++;
    }
  }
  const redHerrings = Object.keys(occurence).filter(key => occurence[key] === 1 && !locations[key]);
  return redHerrings;
}

function getFromDuplicates(toSolve: Clue[]) {
  const occurence: Record<string, FromClue[]> = {};
  for (const clue of toSolve.filter(v => v.type === 'from')) {
    const key = `${clue.di},${clue.dj} from ${clue.right}`;
    if(!occurence[key]) {
      occurence[key] = [];
    }
    occurence[key].push(clue);
  }
  const duplicates = Object.keys(occurence).filter(v => occurence[v].length > 1).map(key => {return {orig: occurence[key][0].left, dup: occurence[key][1].left}});
  return duplicates;
}

function solveClues(locations: Record<string, Position>, toSolve: Clue[]) {
  for(let i = 0; i < toSolve.length; i++) {
    const current = toSolve[i];
    if (current.type === 'from') {
      const {left, right, di, dj} = current;
      if (locations[left] != undefined) {
        const leftPosition = locations[left];
        const rightPosition = {i:leftPosition.i - di, j: leftPosition.j - dj}; 
        locations[right] = rightPosition;
        toSolve.splice(i, 1);
      } else if (locations[right] != undefined) {
        const rightPosition = locations[right];
        const leftPosition = {i:rightPosition.i + di, j: rightPosition.j + dj};
        locations[left] = leftPosition;
        toSolve.splice(i, 1);
      }
    } else {
      const {left, right, middle} = current;
      
      if (locations[middle] != undefined && locations[right] != undefined) { // left is unknown
        const di = locations[right].i - locations[middle].i;
        const dj = locations[right].j - locations[middle].j;
        const leftPosition = {i: locations[middle].i - di, j: locations[middle].j - dj};
        locations[left] = leftPosition;
        toSolve.splice(i, 1);
      } else if (locations[left] != undefined && locations[right] != undefined) { // middle is unknown
        const di = locations[right].i - locations[left].i;
        const dj = locations[right].j - locations[left].j;
        const middlePosition = {i: locations[left].i + di/2, j: locations[left].j + dj/2};
        locations[middle] = middlePosition;
        toSolve.splice(i, 1);
      } else if(locations[left] != undefined && locations[middle] != undefined) { // right is unknown
        const di = locations[middle].i - locations[left].i;
        const dj = locations[middle].j - locations[left].j;
        const rightPosition = {i: locations[middle].i + di, j: locations[middle].j + dj};
        locations[right] = rightPosition;
        toSolve.splice(i, 1);
      }
    }
  }
}

async function solvePartTwo(filename: string) {
  console.log("Solving part two of file:", filename);

  const rl = getRlInterface(filename);
  const locations: Record<string, Position> = {};
  let toSolve: Clue[] = [];

  for await (const line of rl) {
    const [_, location, clue] = line.match(/(\w+) is (.+)/)!;
    if (clue.match(/at \d+,\d+/)) {
      const [_, pos_i, pos_j] = clue.match(/at (\d+),(\d+)/)!;
      const position = {i: parseInt(pos_i), j: parseInt(pos_j)};
      locations[location] = position;
    } else if (clue.includes('between')){
      const [_, leftKey, rightKey] = clue.match(/^between (\w+) and (\w+)$/)!;
      // "X is between A and B" means X is the midpoint of A and B
      toSolve.push({type: 'between', left: leftKey, right: rightKey, middle: location})
    } else if (clue.includes('from')){
      const [_, delta_i, delta_j, sourceKey] = clue.match(/^([+-]\d+),([+-]\d+) from (\w+)$/)!;
      toSolve.push({type: 'from', left: location, right: sourceKey, di: parseInt(delta_i), dj: parseInt(delta_j)});
    }
  }

  // remove red herrings
  const redHerrings = getRedHerrings(locations, toSolve);
  for (const herring of redHerrings) {
    toSolve = toSolve.filter(v => v.left != herring && v.right != herring && (v.type != 'between' || v.middle != herring));
  }

  while(toSolve.length > 0) {
    const length = toSolve.length;
    solveClues(locations, toSolve);
    if(toSolve.length == length) {
      break;
    }
  }

  // remove from duplicates
  const duplicates = getFromDuplicates(toSolve);
  for (const duplicate of duplicates) {
    toSolve = toSolve.filter(c => c.type != 'from' || c.left != duplicate.dup);
  }

  while(toSolve.length > 0) {
    const length = toSolve.length;
    solveClues(locations, toSolve);
    if(toSolve.length == length) {
      break;
    }
  }

  if (toSolve.length > 0) {
    throw new Error(`Clues still left to solve: ${toSolve.length}`);
  }
  const position = locations['X'];
  return `${position.i},${position.j}`;
}



export async function main() {
  console.log(`Hello from day7!`);
  const input1Part1Result = await solvePartOne("input1.txt");
  assert.strictEqual(input1Part1Result, '10185,13797');
  const input2Part1Result = await solvePartOne("input2.txt");
  assert.strictEqual(input2Part1Result, '17803,19883');
  //const input1Part2Result = await solvePartTwo("input1.txt");
  //assert.strictEqual(input1Part2Result, 0);
  const input2Part2Result = await solvePartTwo("input2.txt");
  assert.strictEqual(input2Part2Result, 0);
}
