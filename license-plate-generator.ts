function numberToChar(value: number): string {
  if (value < 10) {
    return value.toString();
  } else {
    return String.fromCharCode(65 + value - 10);
  }
}

function charToNumber(char: string): number {
  if (char >= "0" && char <= "9") {
    return parseInt(char, 10);
  } else if (char >= "A" && char <= "Z") {
    return char.charCodeAt(0) - 65 + 10;
  }
  throw new Error(`Invalid character: ${char}`);
}

export function generateLicensePlate(n: number): string {
  if (n < 0) {
    throw new Error("Position must be non-negative");
  }

  if (n === 0) {
    return "000000";
  }

  const numericGroupSize = 1000000;
  const singleLetterGroupSize = 100000;
  const singleLetterTotalSize = singleLetterGroupSize * 26;
  const doubleLetterGroupSize = 10000;
  const doubleLetterTotalSize = doubleLetterGroupSize * 26 * 26;
  const tripleLetterGroupSize = 1000;
  const tripleLetterTotalSize = tripleLetterGroupSize * 26 * 26 * 26;

  let remaining = n;
  const result = new Array(6).fill("0");

  if (remaining < numericGroupSize) {
    const num = remaining;
    for (let i = 5; i >= 0; i--) {
      result[i] = (Math.floor(num / Math.pow(10, 5 - i)) % 10).toString();
    }
  } else {
    remaining -= numericGroupSize;

    if (remaining < singleLetterTotalSize) {
      const letterIndex = Math.floor(remaining / singleLetterGroupSize);
      const numericPart = remaining % singleLetterGroupSize;

      result[5] = numberToChar(10 + letterIndex);

      for (let i = 4; i >= 0; i--) {
        result[i] = (
          Math.floor(numericPart / Math.pow(10, 4 - i)) % 10
        ).toString();
      }
    } else {
      remaining -= singleLetterTotalSize;

      if (remaining < doubleLetterTotalSize) {
        const letterPairIndex = Math.floor(remaining / doubleLetterGroupSize);
        const numericPart = remaining % doubleLetterGroupSize;

        const firstLetter = Math.floor(letterPairIndex / 26);
        const secondLetter = letterPairIndex % 26;
        result[4] = numberToChar(10 + firstLetter);
        result[5] = numberToChar(10 + secondLetter);

        for (let i = 3; i >= 0; i--) {
          result[i] = (
            Math.floor(numericPart / Math.pow(10, 3 - i)) % 10
          ).toString();
        }
      } else {
        remaining -= doubleLetterTotalSize;

        if (remaining < tripleLetterTotalSize) {
          const letterTripleIndex = Math.floor(
            remaining / tripleLetterGroupSize
          );
          const numericPart = remaining % tripleLetterGroupSize;

          const firstLetter = Math.floor(letterTripleIndex / (26 * 26));
          const secondLetter = Math.floor((letterTripleIndex % (26 * 26)) / 26);
          const thirdLetter = letterTripleIndex % 26;
          result[3] = numberToChar(10 + firstLetter);
          result[4] = numberToChar(10 + secondLetter);
          result[5] = numberToChar(10 + thirdLetter);

          for (let i = 2; i >= 0; i--) {
            result[i] = (
              Math.floor(numericPart / Math.pow(10, 2 - i)) % 10
            ).toString();
          }
        } else {
          remaining -= tripleLetterTotalSize;

          if (remaining < 100 * 26 * 26 * 26 * 26) {
            const letterQuadIndex = Math.floor(remaining / 100);
            const numericPart = remaining % 100;

            const firstLetter = Math.floor(letterQuadIndex / (26 * 26 * 26));
            const secondLetter = Math.floor(
              (letterQuadIndex % (26 * 26 * 26)) / (26 * 26)
            );
            const thirdLetter = Math.floor((letterQuadIndex % (26 * 26)) / 26);
            const fourthLetter = letterQuadIndex % 26;
            result[2] = numberToChar(10 + firstLetter);
            result[3] = numberToChar(10 + secondLetter);
            result[4] = numberToChar(10 + thirdLetter);
            result[5] = numberToChar(10 + fourthLetter);

            for (let i = 1; i >= 0; i--) {
              result[i] = (
                Math.floor(numericPart / Math.pow(10, 1 - i)) % 10
              ).toString();
            }
          } else {
            remaining -= 100 * 26 * 26 * 26 * 26;

            if (remaining < 10 * 26 * 26 * 26 * 26 * 26) {
              const letterFiveIndex = Math.floor(remaining / 10);
              const numericPart = remaining % 10;

              const firstLetter = Math.floor(
                letterFiveIndex / (26 * 26 * 26 * 26)
              );
              const secondLetter = Math.floor(
                (letterFiveIndex % (26 * 26 * 26 * 26)) / (26 * 26 * 26)
              );
              const thirdLetter = Math.floor(
                (letterFiveIndex % (26 * 26 * 26)) / (26 * 26)
              );
              const fourthLetter = Math.floor(
                (letterFiveIndex % (26 * 26)) / 26
              );
              const fifthLetter = letterFiveIndex % 26;
              result[1] = numberToChar(10 + firstLetter);
              result[2] = numberToChar(10 + secondLetter);
              result[3] = numberToChar(10 + thirdLetter);
              result[4] = numberToChar(10 + fourthLetter);
              result[5] = numberToChar(10 + fifthLetter);

              result[0] = numericPart.toString();
            } else {
              remaining -= 10 * 26 * 26 * 26 * 26 * 26;

              const letterSixIndex = remaining;

              const firstLetter = Math.floor(
                letterSixIndex / (26 * 26 * 26 * 26 * 26)
              );
              const secondLetter = Math.floor(
                (letterSixIndex % (26 * 26 * 26 * 26 * 26)) /
                  (26 * 26 * 26 * 26)
              );
              const thirdLetter = Math.floor(
                (letterSixIndex % (26 * 26 * 26 * 26)) / (26 * 26 * 26)
              );
              const fourthLetter = Math.floor(
                (letterSixIndex % (26 * 26 * 26)) / (26 * 26)
              );
              const fifthLetter = Math.floor((letterSixIndex % (26 * 26)) / 26);
              const sixthLetter = letterSixIndex % 26;
              result[0] = numberToChar(10 + firstLetter);
              result[1] = numberToChar(10 + secondLetter);
              result[2] = numberToChar(10 + thirdLetter);
              result[3] = numberToChar(10 + fourthLetter);
              result[4] = numberToChar(10 + fifthLetter);
              result[5] = numberToChar(10 + sixthLetter);
            }
          }
        }
      }
    }
  }

  return result.join("");
}

export function licensePlateToPosition(plate: string): number {
  if (plate.length !== 6) {
    throw new Error("License plate must be exactly 6 characters");
  }

  const plateUpper = plate.toUpperCase();

  if (/^\d{6}$/.test(plateUpper)) {
    return parseInt(plateUpper, 10);
  }

  if (/^\d{5}[A-Z]$/.test(plateUpper)) {
    const numericPart = parseInt(plateUpper.substring(0, 5), 10);
    const letterValue = charToNumber(plateUpper[5]) - 10;
    return 1000000 + letterValue * 100000 + numericPart;
  }

  if (/^\d{4}[A-Z]{2}$/.test(plateUpper)) {
    const numericPart = parseInt(plateUpper.substring(0, 4), 10);
    const firstLetter = charToNumber(plateUpper[4]) - 10;
    const secondLetter = charToNumber(plateUpper[5]) - 10;
    const letterPairIndex = firstLetter * 26 + secondLetter;
    return 1000000 + 26 * 100000 + letterPairIndex * 10000 + numericPart;
  }

  if (/^\d{3}[A-Z]{3}$/.test(plateUpper)) {
    const numericPart = parseInt(plateUpper.substring(0, 3), 10);
    const firstLetter = charToNumber(plateUpper[3]) - 10;
    const secondLetter = charToNumber(plateUpper[4]) - 10;
    const thirdLetter = charToNumber(plateUpper[5]) - 10;
    const letterTripleIndex =
      firstLetter * 26 * 26 + secondLetter * 26 + thirdLetter;
    return (
      1000000 +
      26 * 100000 +
      26 * 26 * 10000 +
      letterTripleIndex * 1000 +
      numericPart
    );
  }

  if (/^\d{2}[A-Z]{4}$/.test(plateUpper)) {
    const numericPart = parseInt(plateUpper.substring(0, 2), 10);
    const firstLetter = charToNumber(plateUpper[2]) - 10;
    const secondLetter = charToNumber(plateUpper[3]) - 10;
    const thirdLetter = charToNumber(plateUpper[4]) - 10;
    const fourthLetter = charToNumber(plateUpper[5]) - 10;
    const letterQuadIndex =
      firstLetter * 26 * 26 * 26 +
      secondLetter * 26 * 26 +
      thirdLetter * 26 +
      fourthLetter;
    return (
      1000000 +
      26 * 100000 +
      26 * 26 * 10000 +
      26 * 26 * 26 * 1000 +
      letterQuadIndex * 100 +
      numericPart
    );
  }

  if (/^\d[A-Z]{5}$/.test(plateUpper)) {
    const numericPart = parseInt(plateUpper.substring(0, 1), 10);
    const firstLetter = charToNumber(plateUpper[1]) - 10;
    const secondLetter = charToNumber(plateUpper[2]) - 10;
    const thirdLetter = charToNumber(plateUpper[3]) - 10;
    const fourthLetter = charToNumber(plateUpper[4]) - 10;
    const fifthLetter = charToNumber(plateUpper[5]) - 10;
    const letterFiveIndex =
      firstLetter * 26 * 26 * 26 * 26 +
      secondLetter * 26 * 26 * 26 +
      thirdLetter * 26 * 26 +
      fourthLetter * 26 +
      fifthLetter;
    return (
      1000000 +
      26 * 100000 +
      26 * 26 * 10000 +
      26 * 26 * 26 * 1000 +
      26 * 26 * 26 * 26 * 100 +
      letterFiveIndex * 10 +
      numericPart
    );
  }

  if (/^[A-Z]{6}$/.test(plateUpper)) {
    const firstLetter = charToNumber(plateUpper[0]) - 10;
    const secondLetter = charToNumber(plateUpper[1]) - 10;
    const thirdLetter = charToNumber(plateUpper[2]) - 10;
    const fourthLetter = charToNumber(plateUpper[3]) - 10;
    const fifthLetter = charToNumber(plateUpper[4]) - 10;
    const sixthLetter = charToNumber(plateUpper[5]) - 10;
    const letterSixIndex =
      firstLetter * 26 * 26 * 26 * 26 * 26 +
      secondLetter * 26 * 26 * 26 * 26 +
      thirdLetter * 26 * 26 * 26 +
      fourthLetter * 26 * 26 +
      fifthLetter * 26 +
      sixthLetter;
    return (
      1000000 +
      26 * 100000 +
      26 * 26 * 10000 +
      26 * 26 * 26 * 1000 +
      26 * 26 * 26 * 26 * 100 +
      26 * 26 * 26 * 26 * 26 * 10 +
      letterSixIndex
    );
  }

  throw new Error(`Invalid license plate format: ${plate}`);
}

export function generateLicensePlateRange(
  start: number,
  end: number
): string[] {
  const plates: string[] = [];
  for (let i = start; i < end; i++) {
    plates.push(generateLicensePlate(i));
  }
  return plates;
}

export function isValidLicensePlate(plate: string): boolean {
  if (plate.length !== 6) return false;

  for (const char of plate) {
    if (!((char >= "0" && char <= "9") || (char >= "A" && char <= "Z"))) {
      return false;
    }
  }

  return true;
}
