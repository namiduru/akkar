import {
  generateLicensePlate,
  licensePlateToPosition,
  generateLicensePlateRange,
  isValidLicensePlate,
} from "./license-plate-generator";
import { runExample } from "./concurrent-fetcher";

function runLicensePlateExample() {
  console.log("=== DMV License Plate Number Generator ===\n");

  console.log("1. Basic sequence (first 20 plates):");
  const first20 = generateLicensePlateRange(0, 20);
  first20.forEach((plate, index) => {
    console.log(`Position ${index}: ${plate}`);
  });

  console.log("\n2. Key transition points:");
  const keyPositions = [
    { n: 999999, desc: "Last all-numeric plate" },
    { n: 1000000, desc: "First plate with letter" },
    { n: 1099999, desc: "Last single-letter plate" },
    { n: 1100000, desc: "First B plate" },
    { n: 3599999, desc: "Last Z plate" },
    { n: 3600000, desc: "First double-letter plate" },
    { n: 3609999, desc: "Last AA plate" },
    { n: 3610000, desc: "First AB plate" },
    { n: 10359999, desc: "Last ZZ plate" },
    { n: 10360000, desc: "First triple-letter plate" },
  ];

  keyPositions.forEach(({ n, desc }) => {
    const plate = generateLicensePlate(n);
    console.log(`Position ${n.toLocaleString()}: ${plate} (${desc})`);
  });

  console.log("\n3. Reverse conversion test:");
  const testPlates = [
    "000000",
    "999999",
    "00000A",
    "99999Z",
    "0000AA",
    "9999ZZ",
    "000AAA",
  ];
  testPlates.forEach((plate) => {
    const position = licensePlateToPosition(plate);
    const backToPlate = generateLicensePlate(position);
    console.log(
      `${plate} → Position ${position.toLocaleString()} → ${backToPlate}`
    );
  });

  console.log("\n4. Validation examples:");
  const validationExamples = [
    "000000",
    "999999",
    "00000A",
    "ZZZZZZ",
    "12345",
    "1234567",
    "12345a",
  ];
  validationExamples.forEach((plate) => {
    const isValid = isValidLicensePlate(plate);
    console.log(`"${plate}" is ${isValid ? "valid" : "invalid"}`);
  });

  console.log("\n5. Statistics:");
  const totalPlates = Math.pow(36, 6);
  console.log(`Total possible license plates: ${totalPlates.toLocaleString()}`);
  console.log(
    `Last plate (position ${(
      totalPlates - 1
    ).toLocaleString()}): ${generateLicensePlate(totalPlates - 1)}`
  );

  console.log("\n=== Example completed ===");
}

runLicensePlateExample();
console.log("--------------------------------");
console.log("--------------------------------");
console.log("--------------------------------");
runExample();
