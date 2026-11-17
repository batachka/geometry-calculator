'use strict';

const operations = [
    {
        label: 'Площадь круга',
        parameters: 'радиус',
        example: '1',
        formula: ([radius]) => Math.PI * radius ** 2,
    },
    {
        label: 'Длина окружности',
        parameters: 'радиус',
        example: '1',
        formula: ([radius]) => 2 * Math.PI * radius,
    },
    {
        label: 'Площадь квадрата',
        parameters: 'сторона',
        example: '3',
        formula: ([side]) => side ** 2,
    },
    {
        label: 'Периметр квадрата',
        parameters: 'сторона',
        example: '3',
        formula: ([side]) => 4 * side,
    },
    {
        label: 'Площадь прямоугольника',
        parameters: 'две стороны',
        example: '2 3',
        formula: ([a, b]) => a * b,
    },
    {
        label: 'Периметр прямоугольника',
        parameters: 'две стороны',
        example: '2 3',
        formula: ([a, b]) => 2 * (a + b),
    },
    {
        label: 'Площадь треугольника',
        parameters: 'основание и высота',
        example: '4 3',
        formula: ([base, height]) => (base / 2) * height,
    },
    {
        label: 'Периметр треугольника',
        parameters: 'три стороны',
        example: '3 4 5',
        formula: (sides) => {
            const [shortest, middle, longest] = [...sides].sort((a, b) => a - b);
            if (shortest <= longest - middle) {
                throw new Error('Сумма двух меньших сторон должна быть больше третьей.');
            }
            return shortest + middle + longest;
        },
    },
];

const DECIMAL = /^[+]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:e[+-]?\d+)?$/i;

function calculate(operation, input) {
    const fields = input.trim().split(/\s+/).filter(Boolean);
    const count = operation.example.split(' ').length;
    if (fields.length !== count) {
        throw new Error(`Ожидается чисел: ${count}. Пример ввода: ${operation.example}.`);
    }

    const sizes = fields.map((field) => {
        const number = DECIMAL.test(field) ? Number(field.replace(',', '.')) : NaN;
        if (!Number.isFinite(number) || number <= 0) {
            throw new Error('Введи положительные числа, разделённые пробелами.');
        }
        return number;
    });
    const result = operation.formula(sizes);
    if (!Number.isFinite(result) || result <= 0) {
        throw new Error('Результат выходит за диапазон чисел. Введи другие размеры.');
    }

    return result;
}

module.exports = { operations, calculate };
