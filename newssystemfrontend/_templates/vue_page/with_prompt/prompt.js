module.exports = [
  {
    type: 'input',
    name: 'page',
    message: 'Name of the page?',
    validate(value) {
      if (!value.length) {
        return 'Pages must have a name.'
      }
      return true
    }
  }
]
