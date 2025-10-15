export default {
  methods: {
    getDataFromTypeAndComplex(element) {
      const id = element.elementTypeAndComplex.toString()
      let option = {}
      if (id.slice(-1) === '1') {
        switch (id.slice(0, -1)) {
          case '1':
            option = this.menuOptions[0]
            break
          case '2':
            option = this.menuOptions[1]
            break
          case '3':
            option = this.menuOptions[2]
            break
          case '4':
            option = this.menuOptions[3]
            break
        }
        option.isComplexElement = false
      } else if (id.slice(-1) === '2') {
        option.name = this.$t('add', {
          element: element.typeName
        })
        option.form = 'complexElementForm'
        option.url = this.complexElementUrl
        option.isComplexElement = true
        this.complexElementForm.templateId['field-input'].optionItems = [
          { id: element.elementType, templateName: element.typeName }
        ]
        this.complexElementForm.templateId.value = element.elementType
      }
      return option
    },
    getDataFromType(element) {
      const type = element.elementType
      let option = {}
      if (type && type < 5) {
        switch (type) {
          case 1:
            option = this.menuOptions[0]
            break
          case 2:
            option = this.menuOptions[1]
            break
          case 3:
            option = this.menuOptions[2]
            break
          case 4:
            option = this.menuOptions[3]
            break
        }
        option.isComplexElement = false
      } else if (type >= 5) {
        option.name = this.$t('add', {
          element: element.typeName
        })
        option.form = 'complexElementForm'
        option.url = this.complexElementUrl
        option.isComplexElement = true
        this.complexElementForm.templateId['field-input'].optionItems = [
          { id: element.elementType, templateName: element.typeName }
        ]
        this.complexElementForm.templateId.value = element.elementType
      }
      return option
    },
    getElTypeIcon(type) {
      let icon = ''
      switch (type) {
        case 1:
          icon = 'video'
          break
        case 2:
          icon = 'music'
          break
        case 3:
          icon = 'image'
          break
        case 4:
          icon = 'text-box'
          break
        case 5:
          icon = 'bulletin-board'
          break
      }
      return icon
    }
  }
}
