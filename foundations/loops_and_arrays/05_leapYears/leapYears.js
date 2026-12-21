const leapYears = function(years) {
    const isDivisibleByFour = years % 4 === 0;
    const isCentury = years % 100 === 0;
    const isDivisibleByFourHundred = years % 400 === 0;

    if(isDivisibleByFour && !isCentury || isDivisibleByFourHundred) {
        return true;
    } else {
        return false;
    }
};

// Do not edit below this line
module.exports = leapYears;
