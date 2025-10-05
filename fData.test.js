import { fetchData, fetchPromise } from "./fData";

test("The data is peanut butter", (done) => {
  function callback(data) {
    try {
      expect(data).toBe("peanut butter");
      done();
    } catch (error) {
      done(error);
    }
  }
  fetchData(callback);
});

test("The Data is peanut butter", () => {
  return expect(fetchPromise()).resolves.toBe("peanut butter");
});

test("The data is peanut butter", async () => {
  const data = await fetchPromise();
  expect(data).toBe("peanut butter");
});
