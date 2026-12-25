import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { describe, it } from "node:test"
import { Prism } from "../src/index.js"
import { build } from "../scripts/build-prism.js"

const languages = [
  "markup",
  "jsx",
  "tsx",
  "swift",
  "kotlin",
  "objectivec",
  "reason",
  "rust",
  "graphql",
  "yaml",
  "go",
  "cpp",
  "markdown",
  "python",
  "json",
]

describe("the bundled Prism", () => {
  it("is what `npm run build:prism` makes from the installed prismjs", async () => {
    const committed = await readFile(
      new URL("../src/prism.min.js", import.meta.url),
      "utf8",
    )
    assert.ok(committed === (await build()), "run `npm run build:prism`")
  })

  it("has every documented language", () => {
    const missing = languages.filter(name => !Prism.languages[name])
    assert.deepEqual(missing, [])
  })

  it("stays off the page and out of the global scope", () => {
    assert.equal(globalThis.Prism, undefined)
    assert.equal(Prism.filename, undefined)
  })
})
