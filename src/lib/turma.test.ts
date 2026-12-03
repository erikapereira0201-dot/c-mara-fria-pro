import { test } from "node:test";
import { strict as assert } from "node:assert";
import { VAGAS } from "./turma";

test("a turma de dezembro tem apenas 6 vagas", () => {
  assert.equal(VAGAS, 6);
});