#!/usr/bin/env node
'use strict';

const readline = require('node:readline/promises');
const { stdin, stdout } = require('node:process');

function calculate(left, operator, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError('Both operands must be finite numbers.');
  }

  // Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      if (right === 0) {
        throw new RangeError('Cannot divide by zero.');
      }
      return left / right;
    default:
      throw new RangeError('Operation must be one of +, -, *, or /.');
  }
}

function parseOperand(value) {
  if (value.trim() === '') {
    throw new TypeError('Operands must be numbers.');
  }

  const operand = Number(value);
  if (!Number.isFinite(operand)) {
    throw new TypeError('Operands must be finite numbers.');
  }

  return operand;
}

async function main() {
  const args = process.argv.slice(2);
  let rl;

  try {
    let leftInput;
    let operator;
    let rightInput;

    if (args.length === 3) {
      [leftInput, operator, rightInput] = args;
    } else if (args.length === 0) {
      rl = readline.createInterface({ input: stdin, output: stdout });

      if (stdin.isTTY) {
        leftInput = await rl.question('First number: ');
        operator = await rl.question('Operation (+, -, *, /): ');
        rightInput = await rl.question('Second number: ');
      } else {
        const values = [];
        for await (const value of rl) {
          values.push(value);
        }
        [leftInput, operator, rightInput] = values;
        if (values.length !== 3) {
          throw new Error('Provide two numbers and an operation on separate lines.');
        }
      }
    } else {
      throw new Error('Usage: node src/calculator.js <number> <operator> <number>');
    }

    const result = calculate(parseOperand(leftInput), operator, parseOperand(rightInput));
    console.log(`Result: ${result}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  } finally {
    rl?.close();
  }
}

if (require.main === module) {
  main();
}

module.exports = { calculate };
