module.exports = {
  // params: ({ args }) => {
  //   const obj = {
  //     file: args.file
  //   }
  //   if (args.components && args.sources) {
  //     obj.imports = args.components
  //     const strs = args.components.split(',')
  //     args.sources.split(',').forEach((s, index) => {
  //       obj[strs[index]] = {}
  //       obj[strs[index]].source = s
  //     })
  //   }

  //   return obj
  // },
  prompt: ({ inquirer }) => {
    // defining questions in arrays ensures all questions are asked before next prompt is executed
    const questions = [
      {
        type: 'input',
        name: 'file',
        message: 'Name of the file to add imports? (ex: ./myfile.vue)'
      },
      {
        type: 'input',
        name: 'imports',
        message:
          'Component names? (separate by comma: "component1, component2, componentN")'
      }
    ]
    return inquirer.prompt(questions).then((nextAnswers) => {
      const { imports } = nextAnswers
      const questions = []
      // these values can be retrieved in the template with: eval(import + '.validation')
      imports.split(',').forEach((componentName) => {
        questions.push({
          type: 'input',
          name: componentName + '.source',
          message: `Input the source for import ${componentName} (ex: import { ${componentName} } from '@/components/${componentName}.vue')`
        })
      })
      // both set of answers must be returned as a merged object, else the previous set of answers won't be available to the templates
      return inquirer
        .prompt(questions)
        .then((allAnswers) => Object.assign({}, nextAnswers, allAnswers))
    })
  }
}
