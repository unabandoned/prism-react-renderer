import { useMemo } from "react"
import normalizeTokens from "../utils/normalizeTokens.js"

export const useTokenize = ({ prism, code, grammar, language }) =>
  useMemo(() => {
    if (grammar == null) return normalizeTokens([code])

    const env = { code, grammar, language, tokens: [] }

    prism.hooks.run("before-tokenize", env)
    env.tokens = prism.tokenize(code, grammar)
    prism.hooks.run("after-tokenize", env)
    return normalizeTokens(env.tokens)
  }, [prism, code, grammar, language])
