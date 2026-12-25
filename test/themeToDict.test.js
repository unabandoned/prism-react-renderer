import assert from "node:assert/strict"
import { describe, it } from "node:test"
import themeToDict from "../src/utils/themeToDict.js"

describe("themeToDict", () => {
  it("converts entry.types to dictionary", () => {
    const input = {
      plain: {
        color: "red",
      },
      styles: [
        {
          types: ["1", "2"],
          style: {
            color: "green",
          },
        },
        {
          types: ["3"],
          style: {
            color: "blue",
          },
        },
        {
          types: ["2"],
          style: {
            color: "orange",
          },
        },
      ],
    }
    const expected = {
      root: {
        color: "red",
      },
      plain: {
        color: "red",
        backgroundColor: undefined,
      },
      1: {
        color: "green",
      },
      2: {
        color: "orange",
      },
      3: {
        color: "blue",
      },
    }
    assert.deepEqual(themeToDict(input, "js"), expected)
    // Check order in which keys were added to implicitly test merge strategy
    assert.deepEqual(
      Object.keys(themeToDict(input, "js")),
      Object.keys(expected),
    )
  })
  it("limits entries by entry.languages", () => {
    const input = {
      plain: {},
      styles: [
        {
          types: ["test"],
          languages: ["js"],
          style: {
            color: "green",
          },
        },
      ],
    }
    assert.deepEqual(themeToDict(input, "js").test, {
      color: "green",
    })
    assert.deepEqual(themeToDict(input, "ocaml").test, undefined)
  })
})
