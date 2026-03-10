const { getPercents } = require('../src/index.js');

// Your tests here

describe('Вычисление процента от числа', () => {
    //positive test
    describe('Успешное выполнение', () => {
        test('должен вычислять стандартный процент (20% от 1000 = 200)', () => { expect(getPercents(20, 1000)).toBe(200); });

        test('должен вычислять процент больше 100% (150% от 1000 = 1500)', () => { expect(getPercents(150, 1000)).toBe(1500); });

        test('должен вычислять процент меньше 1% (0.5% от 1000 = 5)', () => { expect(getPercents(0.5, 1000)).toBe(5); });

        test('должен вычислять дробные проценты (33.33% от 300 = 99.99)', () => { expect(getPercents(33.33, 300)).toBe(99.99); });

        test('должен работать с нулевым процентом (0% от 1000 = 0)', () => { expect(getPercents(0, 1000)).toBe(0); });

        test('должен работать с нулевым числом (50% от 0 = 0)', () => { expect(getPercents(50, 0)).toBe(0); });

        test('должен работать с очень маленькими числами', () => { expect(getPercents(0.0001, 0.0001)).toBeCloseTo(1e-10, 10); });
    });

    // negative test
    describe('Неуспешное выполнение (некорректные данные)', () => {
        test('должен возвращать отрицательное значение при отрицательном проценте', () => { expect(getPercents(-20, 1000)).toBe(-200); });

        test('должен возвращать отрицательное значение при отрицательном числе', () => { expect(getPercents(20, -1000)).toBe(-200); });

        test('должен возвращать положительное значение при отрицательных проценте и числе', () => { expect(getPercents(-20, -1000)).toBe(200); });

        test('должен обрабатывать строковые числа через приведение типов', () => { expect(getPercents("20", "1000")).toBe(200); });

        test('должен возвращать NaN при передаче текстовых строк', () => { expect(getPercents("двадцать", "тысяча")).toBeNaN(); });
    });
});

describe('Корнер-кейсы', () => {
    test('должен обрабатывать undefined (возвращать NaN)', () => {
        expect(getPercents(undefined, 1000)).toBeNaN();
        expect(getPercents(20, undefined)).toBeNaN();
    });

    test('должен обрабатывать null (преобразуется в 0)', () => {
        expect(getPercents(null, 1000)).toBe(0);
        expect(getPercents(20, null)).toBe(0);
    });

    test('должен обрабатывать NaN', () => {
        expect(getPercents(NaN, 1000)).toBeNaN();
        expect(getPercents(20, NaN)).toBeNaN();
    });

    test('должен обрабатывать Infinity', () => {
        expect(getPercents(Infinity, 1000)).toBe(Infinity);
        expect(getPercents(20, Infinity)).toBe(Infinity);
    });

    test('должен обрабатывать очень большие числа', () => {
        expect(getPercents(1e308, 1e308)).toBe(1e616); // Может быть Infinity
    });

    test('должен обрабатывать отсутствие аргументов', () => {
        expect(getPercents()).toBeNaN();
        expect(getPercents(20)).toBeNaN();
    });

    test('должен обрабатывать булевы значения', () => {
        expect(getPercents(true, 1000)).toBe(10); // true = 1
        expect(getPercents(false, 1000)).toBe(0); // false = 0
        expect(getPercents(50, true)).toBe(0.5); // true = 1
    });
});

describe('Точность вычислений', () => {
    test('должен корректно работать с периодическими дробями', () => { expect(getPercents(100/3, 300)).toBeCloseTo(100, 10); });

    test('должен сохранять точность при делении на 100', () => { 
        const result = getPercents(20, 3);
        expect(result).toBe(0.6); // (3 * 20) / 100 = 0.6
});

    test('не должен иметь проблем с плавающей точкой', () => { expect(getPercents(0.1, 0.2)).toBeCloseTo(0.0002, 10); });
});

describe('Различные комбинации', () => {
    const testCases = [
        { percent: 10, number: 100, expected: 10 },
        { percent: 25, number: 200, expected: 50 },
        { percent: 75, number: 80, expected: 60 },
        { percent: 100, number: 500, expected: 500 },
        { percent: 200, number: 50, expected: 100 },
        { percent: 0.1, number: 10000, expected: 10 },
        { percent: 33.33, number: 3, expected: 0.9999 },
    ];

    testCases.forEach(({ percent, number, expected }) => {
        test(`вычисляет ${percent}% от ${number} = ${expected}`, () => { expect(getPercents(percent, number)).toBeCloseTo(expected, 4); });
    });
});