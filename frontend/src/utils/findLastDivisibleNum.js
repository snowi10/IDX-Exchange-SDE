/**
 * Find the last divisible number given the dividend and the divisor. 
 * @param {number} currNum - The number being divided (dividend).
 * @param {number} divisor - The number that is dividing (divisor).
 * @return a number that is divisible by the divisor.
 */
export function findLastDivisibleNum(currNum, divisor) {
    // Go to the previous number while the current number is not divisible by the divisor.
    while (currNum % divisor !== 0) {
        currNum--;
    }

    return currNum;
}
