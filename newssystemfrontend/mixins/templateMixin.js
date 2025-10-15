import {
  TextComponent,
  SelectComponent,
  TreeNodePicker,
  DynamicForm
} from 'premium-tesh-ui-lib'
import { nodeSelected, nodeText } from '~/composables/templates'
import dayjs from '~/node_modules/dayjs'
const localeData = require('dayjs/plugin/localeData')
dayjs.extend(localeData)
require('dayjs/locale/es')

export default {
  data() {
    return {
      form: {
        name: {
          type: TextComponent,
          value: 'name',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('nameLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('nameLabel').toLowerCase()
            })
          }
        },
        weekDay: {
          type: SelectComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('weekDay'),
            expanded: true,
            placeholder: this.$t('placeholder', {
              key: this.$t('weekDay').toLowerCase()
            }),
            optionName: 'name',
            optionItems: []
          },
          render: (v) => {
            return this.weekDays[v]
          },
          save: (v) => {
            return this.weekDays.indexOf(v)
          }
        },
        weekDayN: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          rendervalue: (v) => {
            const dayName = this.form.weekDayName.value
            const postDay = this.weekDays.indexOf(dayName)
            if (this.postDay !== -1) {
              return postDay
            }
          }
        },
        locationId: {
          type: TreeNodePicker,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$tc('location', 1),
            expanded: true,
            horizontal: true,
            placeholder: this.$t('placeholderLoaction', {
              key: this.$tc('location', 1).toLowerCase()
            }),
            propertyNames: { text: 'name' },
            treeData: this.$store.state.locationNodes,
            maxHeight: 220,
            itemNoChildrenIcon: 'tag-text',
            itemCollapsedIcon: 'office-building-marker',
            itemExpandedIcon: 'office-building-marker-outline'
          },
          render: (v) => {
            return v ? { node: { id: v } } : null
          },
          save: (v) => (v ? v.node.id : 0)
        }
      }
    }
  },
  created() {
    dayjs.locale(this.$i18n.locale)
    this.weekDays = dayjs().localeData().weekdays()
    this.form.weekDay['field-input'].optionItems = this.weekDays
  },
  methods: {
    addChildNode() {
      this.form.name.value = ''
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.form,
          cardTitle: this.$t('modalTitle'),
          submitUrl: this.submitUrl,
          editionMode: false,
          isInModal: true
        },
        events: {
          'form-saved': this.updateTree
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    }
  },
  computed: {
    selected() {
      return nodeSelected.value
    },
    selectedNodeText() {
      return nodeText.value
    },
    submitUrl() {
      return `/EmissionTemplate
      `
    }
  }
}
