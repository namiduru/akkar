import {
  generateLicensePlate,
  licensePlateToPosition,
  generateLicensePlateRange,
  isValidLicensePlate,
} from "./license-plate-generator";

/**
 * Test cases based on the README examples
 */
function runTests() {
  console.log("Running License Plate Generator Tests...\n");

  // Test basic sequence
  console.log("1. Testing basic sequence:");
  const basicTests = [
    { n: 0, expected: "000000" },
    { n: 1, expected: "000001" },
    { n: 999999, expected: "999999" },
    { n: 1000000, expected: "00000A" },
    { n: 1000001, expected: "00001A" },
    { n: 1099999, expected: "99999A" },
    { n: 1100000, expected: "00000B" },
    { n: 1100001, expected: "00001B" },
    { n: 1199999, expected: "99999B" },
    { n: 3599999, expected: "99999Z" },
    { n: 3600000, expected: "0000AA" },
    { n: 3600001, expected: "0001AA" },
    { n: 3609999, expected: "9999AA" },
    { n: 3610000, expected: "0000AB" },
    { n: 3610001, expected: "0001AB" },
    { n: 3619999, expected: "9999AB" },
    { n: 3620000, expected: "0000AC" },
    { n: 3859999, expected: "9999AZ" },
    { n: 3860000, expected: "0000BA" },
    { n: 3860001, expected: "0001BA" },
    { n: 10359999, expected: "9999ZZ" },
    { n: 10360000, expected: "000AAA" },
    { n: 10360001, expected: "001AAA" },
    { n: 10360999, expected: "999AAA" },
    { n: 10361000, expected: "000AAB" },
    { n: 10361001, expected: "001AAB" },
    { n: 10385999, expected: "999AAZ" },
    { n: 10386000, expected: "000ABA" },
  ];

  let passed = 0;
  let failed = 0;

  for (const test of basicTests) {
    try {
      const result = generateLicensePlate(test.n);
      if (result === test.expected) {
        console.log(`✓ Position ${test.n}: ${result}`);
        passed++;
      } else {
        console.log(
          `✗ Position ${test.n}: Expected ${test.expected}, got ${result}`
        );
        failed++;
      }
    } catch (error) {
      console.log(`✗ Position ${test.n}: Error - ${error}`);
      failed++;
    }
  }

  console.log(`\nBasic tests: ${passed} passed, ${failed} failed\n`);

  // Test reverse conversion
  console.log("2. Testing reverse conversion:");
  const reverseTests = [
    "000000",
    "000001",
    "999999",
    "00000A",
    "00001A",
    "99999A",
    "00000B",
    "99999Z",
    "0000AA",
    "0001AA",
    "9999AA",
    "0000AB",
    "9999ZZ",
    "000AAA",
    "001AAA",
    "999AAA",
    "000AAB",
    "000ABA",
  ];

  passed = 0;
  failed = 0;

  for (const plate of reverseTests) {
    try {
      const position = licensePlateToPosition(plate);
      const backToPlate = generateLicensePlate(position);
      if (backToPlate === plate) {
        console.log(`✓ ${plate} → Position ${position} → ${backToPlate}`);
        passed++;
      } else {
        console.log(
          `✗ ${plate} → Position ${position} → ${backToPlate} (mismatch)`
        );
        failed++;
      }
    } catch (error) {
      console.log(`✗ ${plate}: Error - ${error}`);
      failed++;
    }
  }

  console.log(
    `\nReverse conversion tests: ${passed} passed, ${failed} failed\n`
  );

  // Test range generation
  console.log("3. Testing range generation:");
  try {
    const range = generateLicensePlateRange(0, 10);
    console.log("First 10 plates:", range);

    const range2 = generateLicensePlateRange(1000000, 1000010);
    console.log("Plates 1000000-1000009:", range2);

    console.log("✓ Range generation working");
  } catch (error) {
    console.log(`✗ Range generation error: ${error}`);
  }

  // Test validation
  console.log("\n4. Testing validation:");
  const validationTests = [
    { plate: "000000", expected: true },
    { plate: "999999", expected: true },
    { plate: "00000A", expected: true },
    { plate: "ZZZZZZ", expected: true },
    { plate: "12345", expected: false }, // too short
    { plate: "1234567", expected: false }, // too long
    { plate: "12345a", expected: false }, // lowercase
    { plate: "12345@", expected: false }, // invalid char
    { plate: "12345-", expected: false }, // invalid char
  ];

  passed = 0;
  failed = 0;

  for (const test of validationTests) {
    const result = isValidLicensePlate(test.plate);
    if (result === test.expected) {
      console.log(`✓ "${test.plate}": ${result}`);
      passed++;
    } else {
      console.log(
        `✗ "${test.plate}": Expected ${test.expected}, got ${result}`
      );
      failed++;
    }
  }

  console.log(`\nValidation tests: ${passed} passed, ${failed} failed\n`);

  // Test some edge cases
  console.log("5. Testing edge cases:");
  try {
    const lastPlate = generateLicensePlate(36 ** 6 - 1);
    console.log(`Last plate (position ${36 ** 6 - 1}): ${lastPlate}`);

    const totalPlates = 36 ** 6;
    console.log(`Total possible plates: ${totalPlates.toLocaleString()}`);

    console.log("✓ Edge cases working");
  } catch (error) {
    console.log(`✗ Edge case error: ${error}`);
  }

  console.log("\nAll tests completed!");
}

// Run the tests
runTests();
