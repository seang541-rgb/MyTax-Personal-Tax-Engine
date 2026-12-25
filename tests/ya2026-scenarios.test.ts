import { expect, it } from "vitest";
import cases from "./fixtures/ya2026.json";
import { calculatePersonalTax } from "../src/personal";

it.each(cases)("$name", ({ input, expected }) => {
  const maritalStatus =
    input.maritalStatus === "married" ? "married" : "single";
  expect(calculatePersonalTax({ ...input, maritalStatus })).toMatchObject(
    expected,
  );
});
