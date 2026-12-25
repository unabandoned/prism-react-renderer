import type { CSSProperties, FunctionComponentElement, ReactNode } from "react"

export type Language = string

/** The parts of Prism that this package uses. Any copy of Prism fits. */
export type PrismToken = {
  type: string
  content: PrismTokenStream
  alias?: string | string[]
}
export type PrismTokenStream = string | PrismToken | (string | PrismToken)[]
export type PrismGrammar = any
export type PrismLib = {
  languages: any
  hooks: {
    run: (name: any, env: any) => void
    add: (name: any, callback: any) => void
  }
  tokenize: (text: string, grammar: any) => (string | any)[]
}

export type Token = {
  types: string[]
  content: string
  empty?: boolean
}

export type EnvConfig = {
  code: string
  grammar: PrismGrammar
  language: Language
  tokens: (string | PrismToken)[]
}

export type StyleObj = CSSProperties

export type LineInputProps = {
  style?: StyleObj
  className?: string
  line: Token[]
  [key: string]: unknown
}
export type LineOutputProps = {
  style?: StyleObj
  className: string
  [key: string]: unknown
}
export type TokenInputProps = {
  style?: StyleObj
  className?: string
  token: Token
  [key: string]: unknown
}
export type TokenOutputProps = {
  style?: StyleObj
  className: string
  children: string
  [key: string]: unknown
}
export type InternalHighlightProps = {
  prism: PrismLib
  theme: PrismTheme
  language: Language
  code: string
  children: (props: RenderProps) => ReactNode
}
export type HighlightProps = {
  prism?: PrismLib
  theme?: PrismTheme
  language: Language
  code: string
  children: (props: RenderProps) => ReactNode
}
export type RenderProps = {
  tokens: Token[][]
  className: string
  style: CSSProperties
  getLineProps: (input: LineInputProps) => LineOutputProps
  getTokenProps: (input: TokenInputProps) => TokenOutputProps
}
export type PrismThemeEntry = {
  color?: string
  cursor?: string
  background?: string
  backgroundImage?: string
  backgroundColor?: string
  textShadow?: string
  fontStyle?: "normal" | "italic"
  fontWeight?:
    | "normal"
    | "bold"
    | "100"
    | "200"
    | "300"
    | "400"
    | "500"
    | "600"
    | "700"
    | "800"
    | "900"
  textDecorationLine?:
    "none" | "underline" | "line-through" | "underline line-through"
  opacity?: number
}
export type PrismTheme = {
  plain: PrismThemeEntry
  styles: Array<{
    types: string[]
    style: PrismThemeEntry
    languages?: Language[]
  }>
}

export const Highlight: (
  props: HighlightProps,
) => FunctionComponentElement<InternalHighlightProps>

/**
 * The Prism that `Highlight` uses. Add languages to it to have them highlighted.
 */
export const Prism: PrismLib & Record<string, any>

export const themes: Record<
  | "dracula"
  | "duotoneDark"
  | "duotoneLight"
  | "github"
  | "nightOwl"
  | "nightOwlLight"
  | "oceanicNext"
  | "okaidia"
  | "palenight"
  | "shadesOfPurple"
  | "synthwave84"
  | "ultramin"
  | "vsDark"
  | "vsLight"
  | "jettwaveDark"
  | "jettwaveLight"
  | "oneDark"
  | "oneLight"
  | "gruvboxMaterialDark"
  | "gruvboxMaterialLight",
  PrismTheme
>

export const normalizeTokens: (tokens: (PrismToken | string)[]) => Token[][]

export const useTokenize: (options: {
  prism: PrismLib
  code: string
  grammar?: PrismGrammar
  language: Language
}) => Token[][]
