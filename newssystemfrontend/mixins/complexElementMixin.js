import { SelectComponent, TextComponent } from 'premium-tesh-ui-lib'
import TabsForm from '@/components/TabsForm'

export default {
  data() {
    return {
      selectedTemplate: null,
      complexElementForm: {
        id: {
          type: null,
          'field-wrapper': { style: 'display:none' }
        },
        name: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('nameLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('nameLabel').toLowerCase()
            })
          }
        },
        templateId: {
          type: SelectComponent,
          default: '',
          value: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('elementTempl'),
            expanded: true,
            placeholder: this.$t('placeholder', {
              key: this.$t('elementTempl').toLowerCase()
            }),
            optionId: 'id',
            optionName: 'templateName',
            optionItems: []
          }
        },
        complexElementDatas: {
          isTabContainer: true,
          value: [],
          render: (v) => {
            if (v && v.length > 0) {
              if (
                this.complexElementForm.complexElementDatas.tabs &&
                this.complexElementForm.complexElementDatas.tabs.length > 0
              ) {
                let sameTypeTab = 0 // If more than 1 same type element assign data in matching tab
                this.complexElementForm.complexElementDatas.tabs.forEach(
                  (tab) => {
                    const datas = v.filter(
                      (element) =>
                        element.elementType === tab.elementType.default
                    )
                    const element = datas[sameTypeTab]
                    Object.keys(tab).forEach((field) => {
                      if (element) {
                        tab[field].value = element[field]
                      }
                    })
                    if (datas.length > 1) sameTypeTab++
                  }
                )
              }
            }
          }
        }
      },
      tabs: [
        {
          id: '4',
          name: 'TextElement',
          label: this.$t('text'),
          form: {},
          hidden: true
        },
        {
          id: '2',
          name: 'AudioElement',
          label: this.$tc('audio'),
          form: {},
          hidden: true
        },
        {
          id: '3',
          name: 'ImageElement',
          label: this.$tc('image'),
          form: {},
          hidden: true
        },
        {
          id: '1',
          name: 'VideoElement',
          label: this.$tc('video'),
          form: {},
          hidden: true
        }
      ],
      elTemplates: [],
      currentTab: '',
      reload: false
    }
  },
  computed: {
    templateTypes() {
      return this.selectedTemplate
        ? this.getTemplateTypes(this.selectedTemplate.fields)
        : []
    },
    complexElementUrl() {
      return this.reload
        ? ''
        : this.filters !== ''
        ? `/ComplexElement?filters=${this.filters}`
        : '/ComplexElement'
    },
    elementTemplUrl() {
      return `/ElementTemplate`
    }
  },
  mounted() {
    this.$watch(
      () => {
        return this.complexElementForm.templateId.value
      },
      (newVal) => {
        if (newVal) {
          this.selectedTemplate = this.elTemplates.filter(
            (el) => el.id === newVal
          )[0]
          if (this.selectedTemplate) {
            const tempTypes = this.getTemplateTypes(
              this.selectedTemplate.fields
            )
            this.tabs.forEach((tab) => {
              const matchs = tempTypes.filter(
                (t) => t.type === parseInt(tab.id)
              )
              if (matchs.length > 0) {
                if (matchs.length > 1) {
                  matchs.forEach((m, index) => {
                    const copy = { ...tab }
                    copy.id = `${tab.id}-${index}` // Math.random().toString()
                    copy.label = m.param
                    copy.hidden = false
                    this.tabs.push(copy)
                  })
                } else {
                  tab.label = matchs[0].param
                  tab.hidden = false
                }
                this.currentTab = tab.id
              } else tab.hidden = true
            })
          }
        }
      }
    )
  },
  methods: {
    loadTemplates() {
      this.$axios
        .get(this.elementTemplUrl)
        .then((response) => {
          this.elTemplates = response.data.results
          // this.complexElementForm.templateId['field-input'].optionItems =
          //   this.elTemplates
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError'),
            type: 'is-danger'
          })
          // eslint-disable-next-line no-console
          console.log(error)
        })
    },
    getTemplateTypes(templParams) {
      const types = []
      const params = JSON.parse(templParams)
      Object.keys(params).forEach((index) => {
        types.push(params[index])
      })
      return types
    },
    prepareTabsForm() {
      this.tabs.forEach((tab, index) => {
        this.tabs[index].form = this[tab.name.replace('Element', 'Form')]
      })
    },
    addComplexEl(data = null, callback = null) {
      this.filters = ''
      this.$buefy.modal.open({
        parent: this,
        component: TabsForm,
        props: {
          form: this.complexElementForm,
          tabs: this.tabs,
          cardTitle: this.$t('complexElements'),
          cardSubtitle: this.$t('add', {
            element: null
          }),
          locale: this.$i18n.locale,
          cardWidth: 550,
          currentTab: this.currentTab,
          submitUrl: this.complexElementUrl
        },
        events: {
          'form-saved': (element) => {
            if (data) {
              delete data.id
              Object.assign(element, data)
            }
            this.onFormSave(element, callback)
          },
          'form-close': this.onFormClose,
          tabChange: (val) => (this.currentTab = val)
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    resetTabs() {
      this.tabs.forEach((tab) => {
        Object.keys(tab.form).forEach((key) => {
          tab.form[key].value = null
        })
        tab.hidden = true
      })
    }
  }
}
