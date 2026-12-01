'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { calculate } = require('../calculator.js');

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
  assert.throws(() => calculate(2, '%', 3), {
    name: 'RangeError',
    message: 'Operation must be one of +, -, *, or /.',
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
});
