import { useGetLineProps } from "./useGetLineProps.js"
import { useGetTokenProps } from "./useGetTokenProps.js"
import { useTokenize } from "./useTokenize.js"
import themeToDict from "../utils/themeToDict.js"

export const Highlight = ({
  children,
  language: _language,
  code,
  theme,
  prism,
}) => {
  const language = _language.toLowerCase()
  const themeDictionary = themeToDict(theme, language)
  const getLineProps = useGetLineProps(themeDictionary)
  const getTokenProps = useGetTokenProps(themeDictionary)
  const grammar = prism.languages[language]
  const tokens = useTokenize({ prism, language, code, grammar })

  return children({
    tokens,
    className: `prism-code language-${language}`,
    style: themeDictionary.root,
    getLineProps,
    getTokenProps,
  })
}
