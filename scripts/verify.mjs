import assert from "node:assert/strict";
import { calculateBaziChart } from "@openfate/bazi-engine";

const sample = calculateBaziChart({
  year: 1980, month: 10, day: 15, hour: 14, minute: 5,
  gender: "male", timezone: 9, longitude: 141.3545,
  enableTrueSolarTime: false, dayBoundaryMode: "MIDNIGHT_00",
});

assert.equal(sample.pillars.year.ganZhi, "庚申");
assert.equal(sample.pillars.month.ganZhi, "丙戌");
assert.equal(sample.pillars.day.ganZhi, "辛酉");
assert.equal(sample.pillars.hour?.ganZhi, "乙未");
assert.equal(sample.dayMaster.char, "辛");

const unknownHour = calculateBaziChart({
  year: 1980, month: 10, day: 15,
  gender: "male", timezone: 9, dayBoundaryMode: "MIDNIGHT_00",
});
assert.equal(unknownHour.pillars.hour, null);
assert.equal(unknownHour.dayMaster.char, "辛");

const solar = calculateBaziChart({
  year: 1980, month: 10, day: 15, hour: 14, minute: 5,
  gender: "male", timezone: 9, longitude: 141.3545,
  enableTrueSolarTime: true, dayBoundaryMode: "MIDNIGHT_00",
});
assert.equal(solar.metadata.trueSolarTimeApplied, true);
assert.ok(solar.solarTimeInfo?.trueSolarTime);

console.log("Calculation checks passed: sample, unknown time, true solar time.");
