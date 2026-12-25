import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { createElement as h } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { Highlight, Prism, themes } from "../src/index.js"

const exampleCode = `
(function someDemo() {
  var test = "Hello World!";
  console.log(test);
})();

return () => <App />;
`.trim()

const renderTokens = ({
  className,
  style,
  tokens,
  getLineProps,
  getTokenProps,
}) =>
  h(
    "pre",
    { className, style },
    tokens.map((line, i) =>
      h(
        "div",
        { ...getLineProps({ line }), key: i },
        line.map((token, key) =>
          h("span", { ...getTokenProps({ token }), key }),
        ),
      ),
    ),
  )

const render = (props, children = renderTokens) =>
  renderToStaticMarkup(h(Highlight, { code: exampleCode, ...props }, children))

// Renders once and hands back what Highlight gives its children
const renderProps = props => {
  let received
  render(props, given => {
    received = given
    return null
  })
  return received
}

const text = html =>
  html
    .replaceAll("</div><div", "</div>\n<div")
    .replace(/<[^>]*>/g, "")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')

describe("<Highlight />", () => {
  it("renders every line of the code with its tokens", t => {
    const html = render({ language: "jsx" })
    assert.equal(text(html).replaceAll("\n\n\n", "\n\n"), exampleCode)
    t.assert.snapshot(html.split("</div>"))
  })

  it("renders unsupported languages as plain text", () => {
    const html = render({ language: "abcdefghijklmnop" })
    assert.match(html, /^<pre class="prism-code language-abcdefghijklmnop"/)
    assert.deepEqual(
      [...new Set(html.match(/<span class="[^"]*"/g))],
      ['<span class="token plain"'],
    )
  })

  it("uses the vsDark theme when no theme is passed", () => {
    assert.deepEqual(
      renderProps({ language: "jsx" }).style,
      themes.vsDark.plain,
    )
    assert.deepEqual(
      renderProps({ language: "jsx", theme: themes.github }).style,
      themes.github.plain,
    )
  })

  it("ignores the case of the language", () => {
    assert.equal(render({ language: "JSX" }), render({ language: "jsx" }))
  })

  it("accepts another copy of Prism", () => {
    const prism = { ...Prism, languages: { shout: { loud: /[A-Z]+/ } } }
    const { tokens } = renderProps({ prism, code: "a B", language: "shout" })
    assert.deepEqual(tokens, [
      [
        { types: ["plain"], content: "a " },
        { types: ["loud"], content: "B" },
      ],
    ])
  })

  it("runs the hooks of Prism", () => {
    const ran = []
    const prism = {
      ...Prism,
      hooks: { run: (name, env) => ran.push([name, env.language]) },
    }
    renderProps({ prism, language: "jsx" })
    assert.deepEqual(ran, [
      ["before-tokenize", "jsx"],
      ["after-tokenize", "jsx"],
    ])
  })
})

describe("getLineProps", () => {
  it("merges what it is given with the theme", () => {
    const { getLineProps } = renderProps({ language: "jsx" })
    assert.deepEqual(
      getLineProps({
        style: { cursor: "pointer" },
        className: "line-class",
        line: [{ types: ["punctuation"], content: "!" }],
        restPropsTest: true,
      }),
      {
        style: {
          color: themes.vsDark.plain.color,
          backgroundColor: undefined,
          cursor: "pointer",
        },
        className: "token-line line-class",
        restPropsTest: true,
      },
    )
  })

  it("leaves no space behind when there is no class name", () => {
    const { getLineProps } = renderProps({ language: "jsx" })
    assert.equal(getLineProps({ line: [] }).className, "token-line")
  })
})

describe("getTokenProps", () => {
  it("merges what it is given with the theme", () => {
    const { getTokenProps } = renderProps({ language: "jsx" })
    assert.deepEqual(
      getTokenProps({
        style: { cursor: "pointer" },
        className: "token-class",
        token: { types: ["keyword"], content: "function" },
        restPropsTest: true,
      }),
      {
        style: { color: "rgb(86, 156, 214)", cursor: "pointer" },
        className: "token keyword token-class",
        restPropsTest: true,
        children: "function",
      },
    )
  })

  // https://github.com/FormidableLabs/prism-react-renderer/issues/11
  it("styles a token named like a property of Object", () => {
    const { tokens, getTokenProps } = renderProps({
      code: "open Common;",
      language: "reason",
    })
    const { style } = getTokenProps({ token: tokens[0][2] })
    assert.notEqual(typeof style, "function")
  })
})
