#!/usr/bin/env node
'use strict';

const readline = require('node:readline/promises');
const { stdin, stdout } = require('node:process');

function validateOperands(left, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError('Both operands must be finite numbers.');
  }
}

function modulo(a, b) {
  validateOperands(a, b);
  if (b === 0) {
    throw new RangeError('Cannot calculate modulo by zero.');
  }
  return a % b;
}

function power(base, exponent) {
  validateOperands(base, exponent);
  return base ** exponent;
}

function squareRoot(n) {
  if (!Number.isFinite(n)) {
    throw new TypeError('Operand must be a finite number.');
  }
  if (n < 0) {
    throw new RangeError('Cannot calculate the square root of a negative number.');
  }
  return Math.sqrt(n);
}

function calculate(left, operator, right) {
  // Supported operations: addition (+), subtraction (-), multiplication (*), division (/), modulo (%), exponentiation (**), and square root (sqrt).
  switch (operator) {
    case '+':
      validateOperands(left, right);
      return left + right;
    case '-':
      validateOperands(left, right);
      return left - right;
    case '*':
      validateOperands(left, right);
      return left * right;
    case '/':
      validateOperands(left, right);
      if (right === 0) {
        throw new RangeError('Cannot divide by zero.');
      }
      return left / right;
    case '%':
      return modulo(left, right);
    case '**':
      return power(left, right);
    case 'sqrt':
      return squareRoot(left);
    default:
      throw new RangeError('Operation must be one of +, -, *, /, %, **, or sqrt.');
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

    if (args.length === 2 && args[0] === 'sqrt') {
      [operator, leftInput] = args;
    } else if (args.length === 3) {
      [leftInput, operator, rightInput] = args;
    } else if (args.length === 0) {
      rl = readline.createInterface({ input: stdin, output: stdout });

      if (stdin.isTTY) {
        leftInput = await rl.question('First number: ');
        operator = await rl.question('Operation (+, -, *, /, %, **, sqrt): ');
        if (operator !== 'sqrt') {
          rightInput = await rl.question('Second number: ');
        }
      } else {
        const values = [];
        for await (const value of rl) {
          values.push(value);
        }
        [leftInput, operator, rightInput] = values;
        const expectedLineCount = operator === 'sqrt' ? 2 : 3;
        if (values.length !== expectedLineCount) {
          throw new Error('Provide a number and operation, plus a second number for binary operations.');
        }
      }
    } else {
      throw new Error('Usage: node src/calculator.js <number> <operator> <number> or node src/calculator.js sqrt <number>');
    }

    const left = parseOperand(leftInput);
    const result = operator === 'sqrt'
      ? calculate(left, operator)
      : calculate(left, operator, parseOperand(rightInput));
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

module.exports = { calculate, modulo, power, squareRoot };
