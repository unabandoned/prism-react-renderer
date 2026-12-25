import { createElement } from "react"
import { Prism } from "./prism.min.js"
import * as themes from "./themes/index.js"
import { Highlight as InternalHighlight } from "./components/highlight.js"
import normalizeTokens from "./utils/normalizeTokens.js"
import { useTokenize } from "./components/useTokenize.js"

/**
 * Uses the instance of Prism that this package exports, unless given another one
 */
const Highlight = props =>
  createElement(InternalHighlight, {
    ...props,
    prism: props.prism || Prism,
    theme: props.theme || themes.vsDark,
  })

export { Highlight, Prism, themes, normalizeTokens, useTokenize }
