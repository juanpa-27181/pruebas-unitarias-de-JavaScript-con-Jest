const oneEuroIs = {
    JPY: 156.5,
    USD: 1.07,
    GBP: 0.87
};

const fromDollarToYen = (dollar) => {
    return dollar * (oneEuroIs.JPY / oneEuroIs.USD);
};

const fromEuroToDollar = (euro) => {
    return euro * oneEuroIs.USD;
};

const fromYenToPound = (yen) => {
    return yen * (oneEuroIs.GBP / oneEuroIs.JPY);
};

module.exports = {
    fromDollarToYen,
    fromEuroToDollar,
    fromYenToPound
};
