const generateRandomNumber = require("./index");

test("generates number between 1 and 100", () => {
  const num = generateRandomNumber();

  expect(num).toBeGreaterThanOrEqual(1);
  expect(num).toBeLessThanOrEqual(100);
});