const themeToDict = (theme, language) => {
  const { plain } = theme
  const themeDict = {}

  for (const { types, languages, style } of theme.styles) {
    if (languages && !languages.includes(language)) continue
    for (const type of types) {
      themeDict[type] = { ...themeDict[type], ...style }
    }
  }

  themeDict.root = plain
  themeDict.plain = { ...plain, backgroundColor: undefined }
  return themeDict
}

export default themeToDict
