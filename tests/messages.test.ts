import { expect, it } from "vitest";
import en from "../messages/en.json";
import id from "../messages/id.json";

const keys = (o: object, path = ""): string[] =>
  Object.entries(o).flatMap(([k, v]) =>
    typeof v === "object" ? keys(v, `${path}${k}.`) : [`${path}${k}`],
  );

it("has the same message keys in both languages", () => {
  expect(keys(en).sort()).toEqual(keys(id).sort());
});
