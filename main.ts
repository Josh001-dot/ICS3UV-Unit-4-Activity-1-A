/**
 * @author Joshua Adeyemi
 * @version 1.0.0
 * @date 2025-12-11
 * @fileoverview This program prints out the time table.
 */

// variables
let numberAsString: string = "";
let numnberAsNumber: number = 0;

//input number
numberAsString = prompt("Enter a number (1-12): ") || "0";
numnberAsNumber = parseInt(numberAsString);

// print times table
console.log('\nTimes Table for ${numberAsNumber}:');
for (let counter: number = 1; counter <= 12; counter++) {
  console.log('${numberASNumber} x ${counter} = ${numberAsNumber * counter}');
}

console.log("/nDone");
