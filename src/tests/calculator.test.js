'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { calculate, modulo, power, squareRoot } = require('../calculator.js');

test('adds the example operands from the image', () => {
  assert.equal(calculate(2, '+', 3), 5);
});

test('subtracts the example operands from the image', () => {
  assert.equal(calculate(10, '-', 4), 6);
});

test('multiplies the example operands from the image', () => {
  assert.equal(calculate(45, '*', 2), 90);
});

test('divides the example operands from the image', () => {
  assert.equal(calculate(20, '/', 5), 4);
});

test('calculates the extended-operation examples from the image', () => {
  assert.equal(modulo(5, 2), 1);
  assert.equal(power(2, 3), 8);
  assert.equal(squareRoot(16), 4);
});

test('calculates modulo and preserves the sign of a negative dividend', () => {
  assert.equal(modulo(10, 3), 1);
  assert.equal(modulo(-10, 3), -1);
  assert.equal(calculate(10, '%', 3), 1);
});

test('throws when calculating modulo by zero', () => {
  assert.throws(() => modulo(10, 0), {
    name: 'RangeError',
    message: 'Cannot calculate modulo by zero.',
  });
});

test('raises a base to a positive, zero, or negative exponent', () => {
  assert.equal(power(2, 3), 8);
  assert.equal(power(5, 0), 1);
  assert.equal(power(2, -2), 0.25);
  assert.equal(calculate(2, '**', 3), 8);
});

test('calculates square roots of zero, perfect squares, and decimals', () => {
  assert.equal(squareRoot(0), 0);
  assert.equal(squareRoot(81), 9);
  assert.equal(squareRoot(2.25), 1.5);
  assert.equal(calculate(81, 'sqrt'), 9);
});

test('throws when calculating the square root of a negative number', () => {
  assert.throws(() => squareRoot(-1), {
    name: 'RangeError',
    message: 'Cannot calculate the square root of a negative number.',
  });
  assert.throws(() => calculate(-1, 'sqrt'), RangeError);
});

test('supports decimal and negative operands for all operations', () => {
  assert.equal(calculate(-1.5, '+', 0.5), -1);
  assert.equal(calculate(-1.5, '-', 0.5), -2);
  assert.equal(calculate(-1.5, '*', 0.5), -0.75);
  assert.equal(calculate(-1.5, '/', 0.5), -3);
});

test('divides zero by a nonzero number', () => {
  assert.equal(calculate(0, '/', 5), 0);
});

test('throws when dividing by zero', () => {
  assert.throws(() => calculate(20, '/', 0), {
    name: 'RangeError',
    message: 'Cannot divide by zero.',
  });
});

test('rejects unsupported operations', () => {
  assert.throws(() => calculate(2, '^', 3), {
    name: 'RangeError',
    message: 'Operation must be one of +, -, *, /, %, **, or sqrt.',
  });
});

test('rejects non-finite operands', () => {
  assert.throws(() => calculate(Number.NaN, '+', 1), {
    name: 'TypeError',
    message: 'Both operands must be finite numbers.',
  });
  assert.throws(() => calculate(1, '*', Number.POSITIVE_INFINITY), {
    name: 'TypeError',
    message: 'Both operands must be finite numbers.',
  });
  assert.throws(() => modulo(1, Number.NaN), TypeError);
  assert.throws(() => power(Number.POSITIVE_INFINITY, 2), TypeError);
  assert.throws(() => squareRoot(Number.NaN), TypeError);
});
