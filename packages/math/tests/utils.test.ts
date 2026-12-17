import { round, roundToStep } from "../src/utils";

describe("round", () => {
  it("keeps exact grid values unchanged in ceil mode", () => {
    expect(round(1.5, 1, "ceil")).toBe(1.5);
    expect(round(2.25, 2, "ceil")).toBe(2.25);
    expect(round(-1.5, 1, "ceil")).toBe(-1.5);
  });

  it("still rounds values above the grid up in ceil mode", () => {
    expect(round(1.54, 1, "ceil")).toBe(1.6);
    expect(round(-1.54, 1, "ceil")).toBe(-1.5);
  });

  it("still corrects floating point error in round mode", () => {
    // 1.005 * 100 is 100.49999999999999 without the epsilon
    expect(round(1.005, 2)).toBe(1.01);
  });

  it("keeps floor mode unchanged", () => {
    expect(round(1.5, 1, "floor")).toBe(1.5);
    expect(round(1.59, 1, "floor")).toBe(1.5);
  });
});

describe("roundToStep", () => {
  it("keeps exact grid values unchanged in ceil mode", () => {
    expect(roundToStep(1.5, 0.1, "ceil")).toBe(1.5);
  });
});
