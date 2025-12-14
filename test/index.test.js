const {
    fromDollarToYen,
    fromEuroToDollar,
    fromYenToPound
} = require('../src/index');

test("One dollar should be 146.26 yen", () => {
    const yen = fromDollarToYen(1);
    expect(yen).toBeCloseTo(146.26, 2);
});

test("One euro should be 1.07 dollars", () => {
    const dollar = fromEuroToDollar(1);
    expect(dollar).toBe(1.07);
});

test("One yen should be 0.00556 pounds", () => {
    const pound = fromYenToPound(1);
    expect(pound).toBeCloseTo(0.00556, 4);
});
