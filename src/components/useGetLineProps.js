import { useCallback } from "react"
import joinClasses from "../utils/joinClasses.js"

export const useGetLineProps = themeDictionary =>
  useCallback(
    // `line` is taken out so that it doesn't end up as an attribute
    ({ className, style, line, ...rest }) => ({
      ...rest,
      className: joinClasses("token-line", className),
      style: { ...themeDictionary.plain, ...style },
    }),
    [themeDictionary],
  )
