import { useCallback } from "react"
import joinClasses from "../utils/joinClasses.js"

export const useGetTokenProps = themeDictionary => {
  const styleForToken = useCallback(
    ({ types, empty }) => {
      if (types.length === 1 && types[0] === "plain") {
        return empty != null ? { display: "inline-block" } : undefined
      } else if (types.length === 1 && empty != null) {
        return themeDictionary[types[0]]
      }

      return Object.assign(
        empty != null ? { display: "inline-block" } : {},
        ...types.map(type => themeDictionary[type]),
      )
    },
    [themeDictionary],
  )

  return useCallback(
    ({ token, className, style, ...rest }) => {
      const output = {
        ...rest,
        className: joinClasses("token", ...token.types, className),
        children: token.content,
        style: styleForToken(token),
      }

      if (style != null) {
        output.style = { ...output.style, ...style }
      }

      return output
    },
    [styleForToken],
  )
}
