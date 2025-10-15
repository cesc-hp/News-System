module.exports = {
  params: ({ args }) => {
    const obj = {
      file: args.file
    }
    if (args.components && args.sources) {
      obj.imports = args.components
      const strs = args.components.split(',')
      args.sources.split(',').forEach((s, index) => {
        obj[strs[index]] = {}
        obj[strs[index]].source = s
      })
    }

    return obj
  }
}
