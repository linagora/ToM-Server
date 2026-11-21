import { describe, expect, it } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const WORKFLOWS = join(import.meta.dir, "..", ".github", "workflows");

describe("GitHub workflows", () => {
  const files = readdirSync(WORKFLOWS).filter((file) => /\.ya?ml$/.test(file));

  it.each(files)("%s pins every external action to a commit sha", (file) => {
    const refs = readFileSync(join(WORKFLOWS, file), "utf8")
      .split("\n")
      .map((line) => line.match(/^\s*(?:-\s+)?uses:\s*([^\s#]+)/)?.[1])
      .filter((ref): ref is string => ref !== undefined && !ref.startsWith("./"));

    expect(refs.filter((ref) => !/@[0-9a-f]{40}$/.test(ref))).toEqual([]);
  });
});
