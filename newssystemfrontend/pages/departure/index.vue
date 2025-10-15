<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="departure"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="departureDefs"
        :custom-headers="true"
        @emit-filter-form="showFilterForm"
      >
        <template #right-extra-header-content>
          <b-tooltip
            type="is-primary"
            :label="$t('filter')"
            size="is-small"
            class="filter-button"
          >
            <b-button
              class="table-buttons"
              :rounded="departureDefs.vbuttons.roundedButtons"
              :outlined="departureDefs.vbuttons.outlinedButtons"
              icon-left="filter"
              type="is-primary is-light"
              @click="showFilterForm"
            >
              <span v-show="filtersCount > 0" class="filter-badge">{{
                filtersCount
              }}</span>
            </b-button>
          </b-tooltip>
        </template>
      </server-table-component>
    </section>
  </div>
</template>

<script>
import {
  TextComponent,
  CheckboxPicker,
  SwitchComponent,
  BoolToTextColumnComponent,
  DateColumnComponent,
  SelectComponent,
  AdvancedFilterComponent,
  FullDateTimePickerComponent,
  GenericFiltersMixin,
  RadioPicker
} from 'premium-tesh-ui-lib'

export default {
  name: 'Departure',
  mixins: [GenericFiltersMixin],
  data() {
    return {
      departureDefs: {
        vtable: {
          headers: [
            {
              text: this.$t('nameLabel'),
              value: 'name',
              align: 'left',
              sortable: true,
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
                    form: {
                      Name: {
                        type: TextComponent,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('nameLabel'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('nameLabel').toLowerCase()
                          }),
                          showClearIcon: true
                        },
                        operators: ['==', '@=*'],
                        activeOperator: '=='
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('newsElementTypes'),
              value: 'newsElementTypeStr',
              align: 'left',
              sortable: true,
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
                    form: {
                      NewsElementTypes: {
                        type: CheckboxPicker,
                        default: [],
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          label: this.$t('newsElementTypes'),
                          options: {}
                        },
                        render: (v) => {
                          const options = []
                          if (Array.isArray(v)) {
                            v.forEach((element) => {
                              options.push(`${element.id}`)
                            })
                          }
                          return options
                        },
                        save: (v) => {
                          const result = []
                          if (Array.isArray(v)) {
                            v.forEach((element) => {
                              result.push({
                                id: parseInt(element)
                              })
                            })
                          }
                          return result
                        }
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('emissionResources'),
              value: 'emissionResourcesStr',
              align: 'left',
              sortable: true,
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
                    form: {
                      EmissionResources: {
                        type: CheckboxPicker,
                        default: [],
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          label: this.$t('emissionResources'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('emissionResources').toLowerCase()
                          }),
                          options: {}
                        },
                        render: (v) => {
                          const options = []
                          if (Array.isArray(v)) {
                            v.forEach((element) => {
                              options.push(`${element.id}`)
                            })
                          }
                          return options
                        },
                        save: (v) => {
                          const result = []
                          if (Array.isArray(v)) {
                            v.forEach((element) => {
                              result.push({
                                id: parseInt(element)
                              })
                            })
                          }
                          return result
                        }
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('departureType'),
              value: 'departureTypeName',
              align: 'left',
              sortable: true,
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
                    form: {
                      DepartureTypeId: {
                        type: SelectComponent,
                        default: '',
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('departureType'),
                          expanded: true,
                          placeholder: this.$t('placeholder', {
                            key: this.$t('departureType').toLowerCase()
                          }),
                          optionId: 'id',
                          optionName: 'name',
                          optionItems: [],
                          showClearIcon: true
                        }
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('restrictionSealed'),
              value: 'isRestrictionSealed',
              align: 'left',
              sortable: true,
              render: {
                type: BoolToTextColumnComponent,
                props: {
                  trueText: this.$t('trueText'),
                  falseText: this.$t('falseText')
                }
              },
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
                    form: {
                      IsRestrictionSealed: {
                        type: RadioPicker,
                        default: null,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          label: this.$t('restrictionSealed'),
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
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('createdBy'),
              value: 'createdBy',
              align: 'left',
              sortable: true,
              custom: true,
              rendervalue: (value) => {
                return value || '---'
              },
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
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
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('createDateTime'),
              value: 'createdDate',
              align: 'left',
              sortable: true,
              render: {
                type: DateColumnComponent,
                props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
                rendervalue: (value) => {
                  return value || '---'
                }
              },
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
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
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('modifiedBy'),
              value: 'modifiedBy',
              align: 'left',
              sortable: true,
              custom: true,
              rendervalue: (value) => {
                return value || '---'
              },
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
                    form: {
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
                  }
                }
              }
            },
            {
              text: this.$t('modifyDateTime'),
              value: 'modifiedDate',
              align: 'left',
              sortable: true,
              render: {
                type: DateColumnComponent,
                props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
                rendervalue: (value) => {
                  return value || '---'
                }
              },
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
                    form: {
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
                          locale: this.$i18n.locale,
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
                }
              }
            },
            {
              text: '',
              value: '',
              fixed: true,
              sortable: false,
              class: 'pa-1 is-inline-flex',
              action: true,
              filter: {
                useFilter: false
              }
            }
          ]
        },
        vicon: {
          roundedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          edit: {
            show: true,
            name: 'pencil',
            type: 'is-primary',
            tooltip: {
              label: this.$t('editDeparture'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteDeparture'),
              type: 'is-danger',
              position: 'is-top'
            }
          }
        },
        vbuttons: {
          roundedButtons: true,
          outlinedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          buttons: []
        },
        title: this.$t('cardTitle'),
        modalTitle: this.$t('modalTitle'),
        editModalTitle: this.$t('editModalTitle'),
        headerIcon: 'animation-play-outline',
        form: {
          id: {
            type: TextComponent,
            default: '',
            'field-wrapper': { class: 'is-12', style: 'display: none' },
            'field-input': {
              label: '',
              isRequired: false
            }
          },
          name: {
            type: TextComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('nameLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('nameLabel').toLowerCase()
              })
            }
          },
          departureTypeId: {
            type: SelectComponent,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('departureType'),
              expanded: true,
              placeholder: this.$t('placeholder', {
                key: this.$t('departureType').toLowerCase()
              }),
              optionId: 'id',
              optionName: 'name',
              optionItems: []
            }
          },
          newsElementTypes: {
            type: CheckboxPicker,
            default: [],
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('newsElementTypes'),
              options: {}
            },
            render: (v) => {
              const options = []
              if (Array.isArray(v)) {
                v.forEach((element) => {
                  options.push(`${element.elementId}`)
                })
              }
              return options
            },
            save: (v) => {
              const result = []
              if (Array.isArray(v)) {
                v.forEach((element) => {
                  result.push({
                    elementId: parseInt(element)
                  })
                })
              }
              return result
            }
          },
          isRestrictionSealed: {
            type: SwitchComponent,
            default: false,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('restrictionSealed'),
              trueObject: {
                value: true,
                label: '',
                tooltip: this.$t('restrictionSealed')
              },
              falseObject: {
                value: false,
                tooltip: { label: this.$t('restrictionSealed') }
              }
            },
            save: (v) => {
              return v && v !== '' ? v : false
            }
          }
        }
      },
      filterForm: {
        DepartureFilter: {
          title: this.$t('cardTitle'),
          icon: 'animation-play-outline',
          form: {
            Name: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('nameLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('nameLabel').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            IsRestrictionSealed: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('restrictionSealed'),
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
            }
          }
        },
        ResourseFilter: {
          title: this.$t('resourse'),
          icon: 'youtube-studio',
          form: {
            EmissionResources: {
              type: CheckboxPicker,
              default: [],
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('emissionResources'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('emissionResources').toLowerCase()
                }),
                options: {}
              },
              render: (v) => {
                const options = []
                if (Array.isArray(v)) {
                  v.forEach((element) => {
                    options.push(`${element.id}`)
                  })
                }
                return options
              },
              save: (v) => {
                const result = []
                if (Array.isArray(v)) {
                  v.forEach((element) => {
                    result.push({
                      id: parseInt(element)
                    })
                  })
                }
                return result
              }
            },
            NewsElementTypes: {
              type: CheckboxPicker,
              default: [],
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('newsElementTypes'),
                options: {}
              },
              render: (v) => {
                const options = []
                if (Array.isArray(v)) {
                  v.forEach((element) => {
                    options.push(`${element.id}`)
                  })
                }
                return options
              },
              save: (v) => {
                const result = []
                if (Array.isArray(v)) {
                  v.forEach((element) => {
                    result.push({
                      id: parseInt(element)
                    })
                  })
                }
                return result
              }
            },
            DepartureTypeId: {
              type: SelectComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('departureType'),
                expanded: true,
                placeholder: this.$t('placeholder', {
                  key: this.$t('departureType').toLowerCase()
                }),
                optionId: 'id',
                optionName: 'name',
                optionItems: [],
                showClearIcon: true
              }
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
                locale: this.$i18n.locale,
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
      filters: '',
      filtersCount: 0,
      filtersConstants: {
        Name: 'name',
        DepartureTypeId: 'departureTypeId',
        NewsElementTypes: 'elementType',
        EmissionResources: 'emissionResource',
        IsRestrictionSealed: 'isRestrictionSealed',
        CreatedBy: 'createdBy',
        CreatedDate: 'createdDate',
        ModifiedBy: 'modifiedBy',
        ModifiedDate: 'modifiedDate',
        day: 'day',
        year: 'year',
        month: 'month'
      }
    }
  },
  head() {
    return {
      title: this.$config.appName
    }
  },
  computed: {
    titleStack() {
      return ['Admin', 'Tables']
    },
    getBasePath() {
      return this.filters !== ''
        ? `/Departure?filters=${this.filters}`
        : `/Departure`
    },
    newsElementTypesUrl() {
      return `/NewsElementType/GetAllAndComplex`
    },
    emissionResourceUrl() {
      return `/EmissionResource`
    },
    departureTypesUrl() {
      return `/DepartureType`
    }
  },
  created() {
    this.loadNewsElementTypes()
    this.loadDepartureTypes()
    this.loadEmissionResources()
  },
  methods: {
    showFilterForm(value) {
      const field = this.departureDefs.vtable.headers.find(
        (el) => el.value === value
      )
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
          filterType: 'departure',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardTitle: this.$t('cardTitle'),
          cardSubtitle: this.$t('filter'),
          enableAdvancedSearch: false,
          modalWidth: field ? 500 : 850,
          simpleMode: !!field
        },
        events: {
          'filters-updated': this.updateFilters,
          'count-results': (q) => this.countResults(q, this.getBasePath),
          'clear-filters': this.resetForm,
          'filters-count': (v) => (this.filtersCount = v)
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    updateFilters(queries) {
      this.queries = { ...this.queries, ...queries }
      this.filters = this.generateUrlFilters()
    },
    generateUrlFilters() {
      const array = []
      let str = ''
      const dateQueries = {}
      const customQueries = {}

      dateQueries.CreatedDate = { ...this.queries.CreatedDate }
      delete this.queries.CreatedDate
      dateQueries.ModifiedDate = { ...this.queries.ModifiedDate }
      delete this.queries.ModifiedDate

      customQueries.EmissionResources = { ...this.queries.EmissionResources }
      customQueries.NewsElementTypes = { ...this.queries.NewsElementTypes }
      delete this.queries.EmissionResources
      delete this.queries.NewsElementTypes
      // 'Container' is a ref for table or CardMenu pagination adjust when limit search
      // 'Container' could be null if isn't needed
      str = this.urlFilters(this.queries, this.filtersConstants, 'departure')
      array.push(str)

      if (this.queries.Name && this.queries.Name.value) {
        this.activeFilter(this.filtersConstants.Name, true)
      } else {
        this.activeFilter(this.filtersConstants.Name, false)
      }
      if (this.queries.DepartureTypeId && this.queries.DepartureTypeId.value) {
        this.activeFilter('departureTypeName', true)
      } else {
        this.activeFilter('departureTypeName', false)
      }
      if (
        this.queries.IsRestrictionSealed &&
        this.queries.IsRestrictionSealed.value
      ) {
        this.activeFilter(this.filtersConstants.IsRestrictionSealed, true)
      } else {
        this.activeFilter(this.filtersConstants.IsRestrictionSealed, false)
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
          this.queries,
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
          this.queries,
          this.filtersConstants
        )
      )
      if (dateQueries.ModifiedDate && dateQueries.ModifiedDate.value) {
        this.activeFilter(this.filtersConstants.ModifiedDate, true)
      } else {
        this.activeFilter(this.filtersConstants.ModifiedDate, false)
      }

      if (
        customQueries.EmissionResources &&
        customQueries.EmissionResources.value
      ) {
        customQueries.EmissionResources.value.forEach((val) => {
          str =
            this.filtersConstants.EmissionResources +
            customQueries.EmissionResources.activeOperator +
            val.id
          array.push(str)
        })
        // this.activeFilter('emissionResourcesStr', true)
        // console.log(
        //   'esto es else: ' + JSON.stringify(customQueries.EmissionResources)
        // )
        // } else {
        //   this.activeFilter('emissionResourcesStr', false)
      }

      if (
        customQueries.NewsElementTypes &&
        customQueries.NewsElementTypes.value
      ) {
        customQueries.NewsElementTypes.value.forEach((val) => {
          str =
            this.filtersConstants.NewsElementTypes +
            customQueries.NewsElementTypes.activeOperator +
            val.id
          array.push(str)
        })
      }
      if (
        customQueries.NewsElementTypes.value &&
        customQueries.NewsElementTypes.value.length === 0
      ) {
        this.activeFilter('newsElementTypeStr', false)
      } else {
        this.activeFilter('newsElementTypeStr', true)
      }
      if (
        customQueries.EmissionResources.value &&
        customQueries.EmissionResources.value.length === 0
      ) {
        console.log(
          'esto es value: ' + JSON.stringify(customQueries.EmissionResources)
        )
        this.activeFilter('emissionResourcesStr', false)
      } else {
        console.log(
          'esto es else: ' + JSON.stringify(customQueries.EmissionResources)
        )
        this.activeFilter('emissionResourcesStr', true)
      }

      return array.join(',')
    },
    resetForm() {
      // this.filters = ''
    },
    loadDepartureTypes() {
      this.$axios
        .get(this.departureTypesUrl)
        .then((response) => {
          this.departureDefs.form.departureTypeId['field-input'].optionItems =
            response.data
          this.filterForm.ResourseFilter.form.DepartureTypeId[
            'field-input'
          ].optionItems = response.data
          this.departureDefs.vtable.headers.forEach((field) => {
            if (field.value === 'departureTypeName') {
              field.filter.filterForm.TextFilter.form.DepartureTypeId[
                'field-input'
              ].optionItems = response.data
            }
          })
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: `Error: ${error.message}`,
            type: 'is-danger'
          })
        })
    },
    loadEmissionResources() {
      this.$axios
        .get(this.emissionResourceUrl)
        .then((response) => {
          const options =
            this.filterForm.ResourseFilter.form.EmissionResources['field-input']
              .options
          response.data.results.forEach((element) => {
            if (options) Object.assign(options, { [element.id]: element.name })
          })
          this.departureDefs.vtable.headers.forEach((field) => {
            if (field.value === 'emissionResourcesStr') {
              const optionsFiltField =
                field.filter.filterForm.TextFilter.form.EmissionResources[
                  'field-input'
                ].options
              response.data.results.forEach((element) => {
                if (optionsFiltField)
                  Object.assign(optionsFiltField, {
                    [element.id]: element.name
                  })
              })
            }
          })
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: `Error: ${error.message}`,
            type: 'is-danger'
          })
        })
    },
    loadNewsElementTypes() {
      if (this.$store.state.elementTypes)
        this.updateTypesData(this.$store.state.elementTypes)
      else
        this.$axios
          .get(this.newsElementTypesUrl)
          .then((response) => {
            this.updateTypesData(response.data)
          })
          .catch((error) => {
            this.$buefy.toast.open({
              message: `Error: ${error.message}`,
              type: 'is-danger'
            })
          })
    },
    updateTypesData(data) {
      const options =
        this.departureDefs.form.newsElementTypes['field-input'].options
      data.forEach((element) => {
        if (options) Object.assign(options, { [element.id]: element.name })
      })
      const optionsFilt =
        this.filterForm.ResourseFilter.form.NewsElementTypes['field-input']
          .options
      data.forEach((element) => {
        if (optionsFilt)
          Object.assign(optionsFilt, { [element.id]: element.name })
      })

      this.departureDefs.vtable.headers.forEach((field) => {
        if (field.value === 'newsElementTypeStr') {
          const optionsFiltField =
            field.filter.filterForm.TextFilter.form.NewsElementTypes[
              'field-input'
            ].options
          data.forEach((element) => {
            if (optionsFiltField)
              Object.assign(optionsFiltField, { [element.id]: element.name })
          })
        }
      })
    },
    activeFilter(value, active) {
      this.departureDefs.vtable.headers.forEach((header) => {
        if (header.value === value) {
          header.filter.isActive = active
        }
      })
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Departures",
    "modalTitle": "Departure",
    "editModalTitle": "Edit Departure",
    "nameLabel": "Name",
    "newsElementTypes": "News Element Types",
    "restrictionSealed": "Restriction Sealed",

    "resourse": "Resources",
    "deleteDeparture": "Deleted Departure",
    "editDeparture": "Edit Departure",
    "departureType": "Departure Type"
  },
  "es": {
    "cardTitle": "Salidas",
    "modalTitle": "Salida",
    "editModalTitle": "Editar Salida",
    "nameLabel": "Nombre",
    "newsElementTypes": "Tipos de Elementos Informativos",
    "restrictionSealed": "Sellada",

    "resourse": "Recursos",
    "deleteDeparture": "Eliminar Salida",
    "editDeparture": "Editar Salida",
    "departureType": "Tipo de salida"
  }
}
</i18n>
