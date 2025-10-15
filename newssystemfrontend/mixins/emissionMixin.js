import {
  TextComponent,
  DateTimeComponent,
  TreeNodePicker,
  DynamicForm,
  FullDateTimePickerComponent,
  SwitchComponent,
  TimeComponent,
  NumberComponent,
  RadioPicker,
  SelectComponent,
  AdvancedFilterComponent
} from 'premium-tesh-ui-lib'
import InputSuggestComponent from '@/components/InputSuggestComponent'
import { nodeSelected, nodeText } from '~/composables/emissions'
import dayjs from '~/node_modules/dayjs'

export default {
  data() {
    return {
      form: {
        id: {
          type: null,
          'field-wrapper': { style: 'display: none' }
        },
        templates: {
          type: SelectComponent,
          default: null,
          value: null,
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('templateLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('templateLabel').toLowerCase()
            }),
            optionItems: [],
            optionId: 'id',
            optionName: 'name',
            isRequired: false,
            expanded: true
          },
          save: (v) => {
            if (this.form.stepOutline.value)
              this.form.stepOutline.value.emissionTemplateId = v
          }
        },
        name: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('nameLabel'),
            placeholder: this.$t('placeholderName', {
              key: this.$t('nameLabel').toLowerCase()
            })
          }
        },
        startDateTime: {
          type: DateTimeComponent,
          default: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('startDateTime'),
            expanded: true,
            placeholder: this.$t('placeholder', {
              key: this.$t('startDateTime').toLowerCase()
            }),
            appendToBody: true,
            format: 'DD/MM/YYYY HH:mm:ss A',
            showClearButton: true,
            showNowButton: true,
            locale: this.$i18n.locale
          },
          render: (v) => {
            return v ? new Date(v) : null
          },
          save: (v) => {
            const date = dayjs(v)
            const show = new Date(v).setUTCHours(date.get('hours'))
            return new Date(show)
          }
        },
        duration: {
          type: TimeComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('durationLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('durationLabel').toLowerCase()
            }),
            showClearButton: true
          },
          save: (v) => {
            return (
              v.getHours() * 3600000 +
              v.getMinutes() * 60000 +
              v.getSeconds() * 1000 +
              0
            )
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
            itemExpandedIcon: 'office-building-marker-outline'
          },
          render: (v) => {
            return v ? { node: { id: v } } : null
          },
          save: (v) => (v ? v.node.id : 0)
        },
        locationName: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          render: (v) => {
            if (this.form.locationId.value)
              Object.assign(this.form.locationId.value.node, {
                name: v
              })
          }
        },
        archived: {
          type: SwitchComponent,
          default: '',
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('store'),
            trueObject: {
              value: true,
              label: '',
              tooltip: ''
            },
            falseObject: {
              value: false,
              tooltip: this.$t('archivedEmission')
            }
          },
          save: (v) => {
            return v || false
          }
        },
        stepOutline: {
          type: null,
          value: { emissionTemplateId: 1, events: [] },
          'field-wrapper': { class: 'is-12', style: 'display: none' }
        }
      },
      filterForm: {
        EmissionFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          form: {
            Name: {
              type: InputSuggestComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('nameLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('nameLabel').toLowerCase()
                }),
                showClearIcon: true,
                optionId: 'id',
                optionName: 'name',
                dataUrl: '/Emission',
                minLengthToShowList: 0
              },
              save: (v) => {
                return v ? v.id : null
              },
              activeOperator: '=='
            },
            LocationName: {
              type: TreeNodePicker,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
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
                showClearIcon: true
              },
              render: (v) => {
                return v ? { node: { id: v } } : null
              },
              save: (v) => (v ? v.node.id : 0)
            },
            Archived: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('archivedEmission'),
                options: {
                  true: this.$t('trueText'),
                  false: this.$t('falseText'),
                  null: this.$t('any')
                },
                customClass: 'radio-group-is-block'
              },
              save: (v) => {
                return v !== 'null' ? v : null
              }
            },
            EventsCount: {
              type: NumberComponent,
              default: 0,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('eventsCount'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('eventsCount').toLowerCase()
                }),
                showClearIcon: true,
                controlsPosition: 'compact',
                controlsAlignment: 'center',
                min: 0
              },
              operators: ['==', '<', '>'],
              activeOperator: '=='
            }
          }
        },
        UserFilter: {
          title: this.$t('users'),
          icon: 'account',
          form: {
            CreatedBy: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('createdBy'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('value').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            ModifiedBy: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('modifiedBy'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('value').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        TimeEmFilter: {
          title: this.$t('timeEm'),
          icon: 'calendar',
          form: {
            AutoFilter: {
              type: SwitchComponent,
              default: true,
              value: true,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('autoFilterEmission'),
                showClearIcon: true,
                trueObject: {
                  value: true,
                  label: '',
                  tooltip: this.$t('trueText')
                },
                falseObject: {
                  value: false,
                  tooltip: this.$t('falseText')
                }
              }
            },
            Duration: {
              type: TimeComponent,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('durationLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('durationLabel').toLowerCase()
                }),
                showClearButton: true
              },
              save: (value) => {
                const duration = value
                  ? value.getHours() * 3600000 +
                    value.getMinutes() * 60000 +
                    value.getSeconds() * 1000 +
                    0
                  : null
                return duration
              },
              operators: ['==', '<', '>'],
              activeOperator: '==',
              showClearButton: true
            },
            StartDateTime: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('startDateTime'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('startDateTime').toLowerCase()
                }),
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.TimeEmFilter.form.StartDateTime.activeOperator =
                    value
                  this.filterForm.TimeEmFilter.form.StartDateTime[
                    'field-input'
                  ].activeOperator = value
                }
              }
            },
            EndDateTime: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('endDateTime'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('endDateTime').toLowerCase()
                }),
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.TimeEmFilter.form.EndDateTime.activeOperator =
                    value
                  this.filterForm.TimeEmFilter.form.EndDateTime[
                    'field-input'
                  ].activeOperator = value
                }
              }
            }
          }
        },
        DatesFilter: {
          title: this.$t('dates'),
          icon: 'calendar',
          form: {
            CreatedDate: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('createDateTime'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('createDateTime').toLowerCase()
                }),
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.DatesFilter.form.CreatedDate.activeOperator =
                    value
                  this.filterForm.DatesFilter.form.CreatedDate[
                    'field-input'
                  ].activeOperator = value
                }
              }
            },
            ModifiedDate: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('modifyDateTime'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('modifyDateTime').toLowerCase()
                }),
                showClearIcon: true,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.DatesFilter.form.ModifiedDate.activeOperator =
                    value
                  this.filterForm.DatesFilter.form.ModifiedDate[
                    'field-input'
                  ].activeOperator = value
                }
              }
            }
          }
        }
      },
      filtersConstants: {
        Name: 'id',
        LocationName: 'locationName',
        Archived: 'archived',
        StartDateTime: 'startDateTime',
        EndDateTime: 'endDateTime',
        Duration: 'duration',
        CreatedBy: 'createdBy',
        CreatedDate: 'createdDate',
        ModifiedBy: 'modifiedBy',
        ModifiedDate: 'modifiedDate',
        EventsCount: 'eventsCount'
      }
    }
  },
  methods: {
    setFormValues(data) {
      Object.keys(this.form).forEach((key) => {
        this.form[key].value = data ? data[key] : null
      })
    },
    addChildNode() {
      this.form.name.value = ''
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.form,
          cardTitle: this.$t('modalTitle'),
          cardSubtitle: this.$t('add', { element: this.$t('emission') }),
          locale: this.$i18n.locale,
          submitUrl: this.emissionPath,
          editionMode: false,
          isInModal: true
        },
        events: {
          'form-saved': () => {
            this.$buefy.toast.open({
              message: this.$t('createSucess'),
              type: 'is-success'
            })
            this.updateTree()
          }
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    editChildNode(emission) {
      this.setFormValues(emission.data)
      this.form.archived['field-wrapper'].style = 'display: inline'

      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.form,
          cardTitle: this.$t('modalTitle'),
          cardSubtitle: this.$t('edit', { element: this.$t('emission') }),
          locale: this.$i18n.locale,
          submitUrl: this.emissionPath,
          editionMode: true,
          isInModal: true
        },
        events: {
          'form-saved': () => {
            this.$buefy.toast.open({
              message: this.$t('editSuccess'),
              type: 'is-success'
            })
            this.hideArchivedField()
            this.updateTree()
          },
          'form-close': this.hideArchivedField,
          'form-error': this.hideArchivedField
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    deleteNode(node) {
      this.$buefy.dialog.confirm({
        message: this.$t('confirmMssg'),
        type: 'is-danger',
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        onCancel: () => {},
        onConfirm: () =>
          this.$axios
            .delete(`${this.emissionPath}/${node.id}`)
            .then((response) => {
              this.$buefy.toast.open({
                message: this.$t('deleteSuccess'),
                type: 'is-success'
              })
              this.updateTree()
            })
            .catch((error) => {
              this.$buefy.toast.open({
                message: error.message,
                type: 'is-danger'
              })
            })
      })
    },
    showFilterForm(value) {
      let field = null
      if (this.resourDefs)
        field = this.resourDefs.vtable.headers.find((el) => el.value === value)
      if (field) {
        this.fieldSelect = field.value
      } else {
        this.fieldSelect = ''
      }
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: field ? field.filter.filterForm : this.filterForm,
          isInModal: true,
          filterType: 'emissions',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardSubtitle: this.$t('filter'),
          cardTitle: this.$t('cardTitle'),
          enableAdvancedSearch: false,
          modalWidth: field ? 500 : 850,
          simpleMode: !!field
        },
        events: {
          'filters-updated': (queries) => {
            // this.manualFiltering = true
            this.updateFilters(queries)
          },
          'count-results': (queries) => {
            this.countResults(queries, this.getBasePath)
          },
          'clear-filters': () => {
            this.manualFiltering = true
            this.resetForm()
          },
          'filters-count': (v) => (this.filtersCount = v)
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    generateUrlFilters() {
      const array = []
      let str = ''
      const dateQueries = {}
      dateQueries.CreatedDate = { ...this.queries.CreatedDate }
      dateQueries.ModifiedDate = { ...this.queries.ModifiedDate }
      dateQueries.StartDateTime = { ...this.queries.StartDateTime }
      dateQueries.EndDateTime = { ...this.queries.EndDateTime }
      delete this.queries.CreatedDate
      delete this.queries.ModifiedDate
      delete this.queries.StartDateTime
      delete this.queries.EndDateTime

      // Keep tracking auto filter
      const autoF = { ...this.queries.AutoFilter }
      delete this.queries.AutoFilter

      if (autoF && !autoF.value) {
        this.manualFiltering = true
      } else this.manualFiltering = false

      str = this.urlFilters(
        this.queries,
        this.filtersConstants,
        'emissionContainer'
      )
      array.push(str)
      if (this.queries.Name && this.queries.Name.value) {
        this.activeFilter(this.filtersConstants.Name, true)
      } else {
        this.activeFilter(this.filtersConstants.Name, false)
      }
      if (this.queries.Duration && this.queries.Duration.value) {
        this.activeFilter(this.filtersConstants.Duration, true)
      } else {
        this.activeFilter(this.filtersConstants.Duration, false)
      }
      if (this.queries.LocationName && this.queries.LocationName.value) {
        this.activeFilter(this.filtersConstants.LocationName, true)
      } else {
        this.activeFilter(this.filtersConstants.LocationName, false)
      }
      if (this.queries.Archived && this.queries.Archived.value) {
        this.activeFilter(this.filtersConstants.Archived, true)
      } else {
        this.activeFilter(this.filtersConstants.Archived, false)
      }
      if (this.queries.CreatedBy && this.queries.CreatedBy.value) {
        this.activeFilter(this.filtersConstants.CreatedBy, true)
      } else {
        this.activeFilter(this.filtersConstants.CreatedBy, false)
      }
      if (this.queries.ModifiedBy && this.queries.ModifiedBy.value) {
        this.activeFilter(this.filtersConstants.ModifiedBy, true)
      } else {
        this.activeFilter(this.filtersConstants.ModifiedBy, false)
      }

      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'CreatedDate',
          'CreatedDate',
          dateQueries,
          this.filtersConstants
        )
      )
      if (dateQueries.CreatedDate && dateQueries.CreatedDate.value) {
        this.activeFilter(this.filtersConstants.CreatedDate, true)
      } else {
        this.activeFilter(this.filtersConstants.CreatedDate, false)
      }
      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'ModifiedDate',
          'ModifiedDate',
          dateQueries,
          this.filtersConstants
        )
      )
      if (dateQueries.ModifiedDate && dateQueries.ModifiedDate.value) {
        this.activeFilter(this.filtersConstants.ModifiedDate, true)
      } else {
        this.activeFilter(this.filtersConstants.ModifiedDate, false)
      }
      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'StartDateTime',
          'StartDateTime',
          dateQueries,
          this.filtersConstants
        )
      )
      if (dateQueries.StartDateTime && dateQueries.StartDateTime.value) {
        this.activeFilter(this.filtersConstants.StartDateTime, true)
      } else {
        this.activeFilter(this.filtersConstants.StartDateTime, false)
      }
      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'EndDateTime',
          'EndDateTime',
          dateQueries,
          this.filtersConstants
        )
      )
      if (dateQueries.EndDateTime && dateQueries.EndDateTime.value) {
        this.activeFilter(this.filtersConstants.EndDateTime, true)
      } else {
        this.activeFilter(this.filtersConstants.EndDateTime, false)
      }

      return array.join(',')
    },
    hideTemplateField() {
      this.form.templates['field-wrapper'].style = 'display: none'
    },
    hideArchivedField() {
      this.form.archived['field-wrapper'].style = 'display: none'
    },
    activeFilter(value, active) {
      if (this.resourDefs)
        this.resourDefs.vtable.headers.forEach((header) => {
          if (header.value === value) {
            header.filter.isActive = active
          }
          if (value === 'id' && header.value === 'name') {
            header.filter.isActive = active
          }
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
      return `/Emission`
    }
  }
}
