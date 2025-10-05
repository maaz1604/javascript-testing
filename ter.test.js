import { myfun } from "./sum";

test("object assignment", () => {
  const data = { one: 1 };
  data["two"] = 2;
  expect(data).toEqual({ one: 1, two: 2 });
});

test("null to be falsy", () => {
  const n = null;
  expect(n).toBeFalsy();
});

test("throws an invalid input", () => {
  expect(() => {
    myfun(invalidInput);
  }).toThrow();
});
