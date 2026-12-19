import { describe, expect, it } from "vitest";
import { getAqiStatus, getAqiWidth } from "./utils";

describe("AQI helpers", () => {
  it("classifies good and moderate air quality", () => {
    expect(getAqiStatus(32).label).toBe("Good");
    expect(getAqiStatus(76).label).toBe("Moderate");
  });

  it("classifies unhealthy air quality", () => {
    expect(getAqiStatus(168).label).toBe("Unhealthy");
  });

  it("caps the AQI progress width at 100 percent", () => {
    expect(getAqiWidth(600)).toBe("100%");
  });
});
