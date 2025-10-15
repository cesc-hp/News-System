import {
  TextComponent,
  SelectComponent,
  DynamicForm,
  TreeNodePicker,
  TimeComponent
} from 'premium-tesh-ui-lib'
import dayjs from 'dayjs'
import InputSuggestComponent from '@/components/InputSuggestComponent'
const duration = require('dayjs/plugin/duration')
dayjs.extend(duration)

export default {
  data() {
    return {
      ElementForm: {
        id: {
          type: null,
          'field-wrapper': { style: 'display: none' }
        },
        elementId: {
          type: TextComponent,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: true
          }
        },
        stepOutlineEventId: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          save: (v) => {
            return v || this.$store.state.selectedInfEvent.id || null
          }
        },
        content: {
          type: null,
          'field-wrapper': { style: 'display: none' }
        },
        elementName: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('nameLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('nameLabel').toLowerCase()
            })
          },
          readonly: true,
          render: (v) => {
            if (v) this.ElementForm.elementName.readonly = true
            else this.ElementForm.elementName.readonly = false
            return v
          },
          save: (v) => {
            if (v) this.ElementForm.content.value = v
            return v
          }
        },
        elementType: {
          type: SelectComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('elementType'),
            expanded: true,
            optionItems: [],
            optionId: 'id',
            optionName: 'name',
            placeholder: this.$t('placeholderSelect', {
              key: this.$t('elementType').toLowerCase()
            })
          },
          readonly: true,
          render: (v) => {
            if (v) this.ElementForm.elementType.readonly = true
            else this.ElementForm.elementType.readonly = false
            return v
          }
        },
        locationId: {
          type: TreeNodePicker,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$tc('location', 1),
            expanded: true,
            horizontal: true,
            placeholder: this.$t('placeholder', {
              key: this.$tc('location', 1).toLowerCase()
            }),
            propertyNames: { text: 'name' },
            treeData: this.$store.state.locationNodes,
            maxHeight: 220,
            itemNoChildrenIcon: 'tag-text',
            itemCollapsedIcon: 'office-building-marker',
            itemExpandedIcon: 'office-building-marker-outline',
            isRequired: true
          },
          render: (v) => {
            this.ElementForm.locationId['field-input'].treeData =
              this.$store.state.locationNodes
            return v ? { node: { id: v } } : null
          },
          save: (v) => (v ? v.node.id || v : 0)
        },
        locationName: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          render: (v) => {
            if (this.ElementForm.locationId.value)
              Object.assign(this.ElementForm.locationId.value.node, {
                name: v
              })
          }
        },
        personEmissorId: {
          type: InputSuggestComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$tc('emissor'),
            expanded: true,
            placeholder: this.$t('placeholderSelect', {
              key: this.$tc('emissor').toLowerCase()
            }),
            optionId: 'id',
            optionName: 'fullName',
            dataUrl: '/Person/Emissors',
            minLengthToShowList: 0
          },
          save: (v) => {
            return v.id || v
          }
        },
        departureId: {
          type: InputSuggestComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('departureLabel'),
            expanded: true,
            placeholder: this.$t('placeholderSelect', {
              key: this.$t('departureLabel').toLowerCase()
            }),
            optionId: 'id',
            optionName: 'name',
            dataUrl: '/Departure',
            minLengthToShowList: 0
          },
          save: (v) => {
            return v.id || v
          }
        },
        emissionResourceId: {
          type: InputSuggestComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('resourceE'),
            expanded: true,
            placeholder: this.$t('placeholderSelect', {
              key: this.$t('resourceE').toLowerCase()
            }),
            optionId: 'id',
            optionName: 'name',
            dataUrl: '/EmissionResource',
            minLengthToShowList: 0
          },
          save: (v) => {
            return v.id || v
          }
        },
        departurePath: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('departurePath'),
            placeholder: this.$t('placeholder', {
              key: this.$t('departurePath').toLowerCase()
            })
          }
        },
        group: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          render: (v) => {
            if (typeof v === 'string') {
              const data = v.split('-')
              this.ElementForm.departureId.value = parseInt(
                data.length > 0 ? data[0] : data
              )
            }
          }
        },
        pietaje: {
          type: TimeComponent,
          default: 0,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('startTime'),
            placeholder: this.$t('placeholder', {
              key: this.$t('startTime').toLowerCase()
            }),
            position: 'is-top-right'
          },
          readonly: false,
          render: (v) => {
            v = new Date(this.ElementForm.start.value)
            return v
          },
          save: (v) => {
            this.ElementForm.start.value = dayjs(v).toDate()
            return dayjs(v).format('HH:mm:ss')
          }
        },
        startBy: {
          type: null,
          default: 0,
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {},
          render: (v) => {
            return (v = this.ElementForm.start.value)
          },
          save: (v) => {
            return dayjs(this.ElementForm.start.value || v || null)
              .add(this.timelineOffset)
              .format('YYYY-MM-DDTHH:mm:ss.SSS')
          }
        },
        start: {
          type: null,
          'field-wrapper': { style: 'display: none' }
        },
        end: {
          type: null,
          'field-wrapper': { style: 'display: none' }
        },
        estimatedTime: {
          type: TimeComponent,
          default: 0,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('estimatedTime'),
            placeholder: this.$t('placeholder', {
              key: this.$t('estimatedTime').toLowerCase()
            }),
            position: 'is-top-right'
          },
          readonly: false,
          render: (value) => {
            value = this.calculateDuration(
              this.ElementForm.start.value,
              this.ElementForm.end.value
            )
            const time = dayjs.duration(value)
            return new Date(
              new Date(this.ElementForm.start.value).setHours(
                time.hours(),
                time.minutes(),
                time.seconds(),
                time.milliseconds()
              )
            )
          },
          save: (v) => {
            return dayjs(v).diff(
              dayjs(v).hour(0).minute(0).second(0).millisecond(0)
            )
          }
        }
      }
    }
  },
  beforeDestroy() {
    this.$store.commit('updateInfElement', null)
    this.$store.commit('updateSelectedInfEvent', null)
  },
  computed: {
    timeline() {
      return this.$refs.timeline
    }
  },
  watch: {
    '$store.state.elementTypes'(newVal) {
      if (newVal && newVal.length)
        this.ElementForm.elementType['field-input'].optionItems = newVal
    },
    'ElementForm.elementId.value'(v) {
      if (v && typeof v === 'object') {
        this.ElementForm.elementName.value = v.name
        this.ElementForm.elementType.value = v.elementType
      }
    }
  },
  methods: {
    addInfElement(item, callback) {
      if (!item.elementId && item.elementType) {
        if (this.checkItemAllowed(item)) {
          const option = this.getDataFromType(item)
          if (option.isComplexElement) this.addComplexEl(item, callback)
          else {
            this.filtersDefs.form.MediaInfo.form.MediaType.value =
              item.elementType
            if (item.elementType !== 3)
              this.filtersDefs.form.MediaProps.form.Duration[
                'field-wrapper'
              ].style = ''
            else
              this.filtersDefs.form.MediaProps.form.Duration[
                'field-wrapper'
              ].style = 'display: none;'

            this.$store.commit('updateInfElement', item)
            this.addNewElement(option, item, callback)
          }
        } else callback(null)
      } else if (item.elementId) {
        if (this.checkItemAllowed(item)) {
          if (item.duration)
            item.end = dayjs(item.start)
              .add(item.duration, 'milliseconds')
              .toString()
          callback(item)
          if (this.timeline) this.timeline.focus(item.id)
          this.$store.commit('updateInfElement', item)
        } else callback(null)
      } else callback(null)
    },
    createInfElementInTable() {
      this.ElementForm.elementId['field-wrapper'].style = 'display: inherit'
      this.ElementForm.elementName['field-wrapper'].style = 'display: none'
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.ElementForm,
          cardTitle: this.$tc('newsElements'),
          cardSubtitle: this.$t('add', {
            element: null
          }),
          submitUrl: '/ElementsForStepOutlineEvent',
          editionMode: false,
          isInModal: true,
          locale: this.$i18n.locale
        },
        events: {
          'form-saved': (data) => {
            this.onUpdateInfElement(data.elementForEvents)
            this.$store.commit('updateInfElement', null)
            this.$buefy.toast.open({
              message: `${this.$t('addSuccess')}`,
              type: 'is-success'
            })
          },
          'form-close': () => {
            this.ElementForm.elementId['field-wrapper'].style = 'display: none'
            this.ElementForm.elementName['field-wrapper'].style =
              'display: inherit'
            // this.$store.commit('updateInfElement', item)
            // callback(item)
          }
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    updateInfElement(item, callback) {
      if (
        item &&
        item.id &&
        item.elementId &&
        this.$store.state.selectedInfEvent
      ) {
        Object.keys(this.ElementForm).forEach((key) => {
          this.ElementForm[key].value = item[key]
        })
        this.$buefy.modal.open({
          parent: this,
          component: DynamicForm,
          props: {
            form: this.ElementForm,
            cardTitle: this.$tc('newsElements'),
            cardSubtitle: this.$t(item.stepOutlinesEventId ? 'edit' : 'add', {
              element: null
            }),
            submitUrl: '/ElementsForStepOutlineEvent',
            editionMode:
              item.stepOutlinesEventId && item.stepOutlinesEventId >= 0,
            isInModal: true,
            locale: this.$i18n.locale
          },
          events: {
            'form-saved': (data) => {
              this.onUpdateInfElement(data.elementForEvents)
              this.$store.commit('updateInfElement', null)
              this.$buefy.toast.open({
                message: `${this.$t(
                  item.stepOutlinesEventId ? 'editSuccess' : 'addSuccess'
                )}`,
                type: 'is-success'
              })
            },
            'form-close': () => {
              // this.$store.commit('updateInfElement', item)
              // callback(item)
            }
          },
          hasModalCard: true,
          trapFocus: true,
          canCancel: ['escape', 'x']
        })
      }
    },
    calculateDuration(start, end) {
      const date1 = dayjs(start)
      const date2 = dayjs(end)

      return date2.diff(date1)
    },
    onDeleteElement(item, callback) {
      this.$buefy.dialog.confirm({
        message: this.$t('confirmMssg'),
        type: 'is-danger',
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        onCancel: () => (this.selectedElementTempl = null),
        onConfirm: () => this.deleteItem(item, callback)
      })
    },
    onFormSave(item, callback) {
      item.elementId = item.elementId || item.id
      item.elementName = item.name
      item.content = item.name + `(${this.$t('editing')})`

      this.$store.commit('updateInfElement', item)
      if (callback) {
        callback(item)
        if (this.timeline) this.timeline.focus(item.id)
      }
    },
    onFormClose() {
      this.filtersDefs.form.MediaInfo.form.MediaType.value =
        this.$store.state.infElement && this.$store.state.infElement.elementType
    },
    deleteItem(item, callback) {
      if (item.stepOutlinesEventId)
        this.$axios
          .delete(`/ElementsForStepOutlineEvent/${item.id}`)
          .then((response) => {
            if (callback) callback(item)
            if (
              this.$store.state.infElement &&
              this.$store.state.infElement.id === item.id
            )
              this.$store.commit('updateInfElement', null)
            this.$buefy.toast.open({
              message: `${this.$t('deleteSuccess')}`,
              type: 'is-success'
            })
          })
          .catch((error) => {
            this.$buefy.toast.open({
              message: `Error: ${error.message}`,
              type: 'is-danger'
            })
          })
      else {
        if (
          this.$store.state.infElement &&
          this.$store.state.infElement.id === item.id
        )
          this.$store.commit('updateInfElement', null)
        if (callback) callback(item)
      }
    }
  }
}
