module.exports = {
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
        name: 'library',
        message: `Input the library source of imports?`
      },
      {
        type: 'input',
        name: 'imports',
        message:
          'Component names? (separate by comma: "component1, component2, componentN")'
      }
    ]
    return inquirer.prompt(questions).then((nextAnswers) => {
      const questions = []
      // both set of answers must be returned as a merged object, else the previous set of answers won't be available to the templates
      return inquirer
        .prompt(questions)
        .then((allAnswers) => Object.assign({}, nextAnswers, allAnswers))
    })
  }
}
