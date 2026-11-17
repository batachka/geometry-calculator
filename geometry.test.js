'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { operations, calculate } = require('./geometry');

const expected = [Math.PI, 2 * Math.PI, 9, 12, 6, 10, 6, 12];

for (const [index, operation] of operations.entries()) {
    test(operation.label, () => {
        assert.equal(calculate(operation, operation.example), expected[index]);
    });
}

test('Десятичные размеры через запятую и точку', () => {
    assert.equal(calculate(operations[4], '2,5  3.2'), 8);
});

test('Неверное количество размеров, буквы, ноль и отрицательное число', () => {
    assert.throws(() => calculate(operations[5], '2'), /Ожидается чисел/);
    for (const input of ['2 abc', '2 0', '2 -3', '2 Infinity']) {
        assert.throws(() => calculate(operations[5], input), /положительные числа/);
    }
});

test('Невозможный треугольник и переполнение', () => {
    assert.throws(() => calculate(operations[7], '1 2 3'), /Сумма двух меньших/);
    assert.throws(() => calculate(operations[0], '1e300'), /за диапазон/);
});
