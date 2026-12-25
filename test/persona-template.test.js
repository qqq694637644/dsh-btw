import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync(new URL("../lib/index.js", import.meta.url), "utf8");

test("workspace persona renders without prompt-variable references", () => {
	const match = source.match(/const CHILD_PERSONA = `([\s\S]*?)`;/);
	assert.ok(match, "CHILD_PERSONA template must exist");
	const text = match[1];
	assert.match(text, /项目根目录/);
	// dsh-system-prompt treats every `{{...}}` group as a prompt variable and
	// only registers provider/model; the working directory arrives via the
	// host's working-directory context instead.
	assert.equal(text.includes("{{"), false, "persona must not contain prompt variable syntax");
});
