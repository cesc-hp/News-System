<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="infotape"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="emisTemplDefs"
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
              :rounded="emisTemplDefs.vbuttons.roundedButtons"
              :outlined="emisTemplDefs.vbuttons.outlinedButtons"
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
  TreeNodePicker,
  SelectComponent,
  DateColumnComponent,
  AdvancedFilterComponent,
  FullDateTimePickerComponent,
  TimeComponent,
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'
import dayjs from '~/node_modules/dayjs'
const localeData = require('dayjs/plugin/localeData')
const duration = require('dayjs/plugin/duration')
dayjs.extend(localeData)
dayjs.extend(duration)
require('dayjs/locale/es')

export default {
  name: 'EmissionTempl',
  mixins: [GenericFiltersMixin],
  data() {
    return {
      emisTemplDefs: {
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
              text: this.$t('durationLabel'),
              value: 'duration',
              align: 'left',
              sortable: true,
              custom: true,
              rendervalue: (value) => {
                const time = dayjs.duration(value)
                return time.format('HH:mm:ss')
              },
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
                    form: {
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
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('weekDay'),
              value: 'weekDay',
              align: 'left',
              sortable: true,
              rendervalue: (v) => {
                return this.weekDays[v]
              },
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
                    form: {
                      WeekDay: {
                        type: SelectComponent,
                        default: '',
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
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
                        }
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$tc('location'),
              value: 'locationName',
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
                          itemExpandedIcon: 'office-building-marker-outline'
                        },
                        render: (v) => {
                          return v ? { node: { id: v } } : null
                        },
                        save: (v) => (v ? v.node.id : 0)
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
              label: this.$t('editTemplate'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteTemplate'),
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
        headerIcon: 'content-duplicate',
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
              const dayName = this.emisTemplDefs.form.weekDayName.value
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
          },
          locationName: {
            type: null,
            'field-wrapper': { style: 'display: none' },
            render: (v) => {
              Object.assign(this.emisTemplDefs.form.locationId.value.node, {
                name: v
              })
            }
          }
        }
      },
      filterForm: {
        EmisTempFilter: {
          title: this.$t('cardTitle'),
          icon: 'content-duplicate',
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
                itemExpandedIcon: 'office-building-marker-outline'
              },
              render: (v) => {
                return v ? { node: { id: v } } : null
              },
              save: (v) => (v ? v.node.id : 0)
            },
            WeekDay: {
              type: SelectComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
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
      weekDays: [],
      filters: '',
      filtersCount: 0,
      filtersConstants: {
        Name: 'name',
        Duration: 'duration',
        LocationName: 'locationName',
        WeekDay: 'weekDay',
        NewsSource: 'newsSource',
        CreatedBy: 'createdBy',
        CreatedDate: 'createdDate',
        ModifiedBy: 'modifiedBy',
        ModifiedDate: 'modifiedDate'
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
        ? `/EmissionTemplate?filters=${this.filters}`
        : `/EmissionTemplate`
    },
    locationUrl() {
      return `/Location`
    }
  },
  created() {
    dayjs.locale(this.$i18n.locale)
    this.weekDays = dayjs().localeData().weekdays()
    this.emisTemplDefs.form.weekDay['field-input'].optionItems = this.weekDays
  },
  methods: {
    showFilterForm(value) {
      this.filterForm.EmisTempFilter.form.WeekDay['field-input'].optionItems =
        this.weekDays
      const field = this.emisTemplDefs.vtable.headers.find(
        (el) => el.value === value
      )
      if (field && field.value === 'weekDay') {
        field.filter.filterForm.TextFilter.form.WeekDay[
          'field-input'
        ].optionItems = this.weekDays
      } else {
        this.fieldSelect = ''
      }
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: field ? field.filter.filterForm : this.filterForm,
          isInModal: true,
          filterType: 'events',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardTitle: this.$t('cardTitle'),
          cardSubtitle: this.$t('filter'),
          enableAdvancedSearch: false,
          modalWidth: field ? 500 : 700,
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

      if (this.queries.Name) {
        if (this.queries.Name.value) {
          str =
            this.filtersConstants.Name +
            this.queries.Name.activeOperator +
            this.queries.Name.value
          array.push(str)
          this.activeFilter(this.filtersConstants.Name, true)
        } else {
          this.activeFilter(this.filtersConstants.Name, false)
        }
      }
      if (this.queries.LocationName) {
        if (this.queries.LocationName.value) {
          str =
            this.filtersConstants.LocationName +
            this.queries.LocationName.activeOperator +
            this.queries.LocationName.value
          array.push(str)
          this.activeFilter(this.filtersConstants.LocationName, true)
        } else {
          this.activeFilter(this.filtersConstants.LocationName, false)
        }
      }
      if (this.queries.WeekDay) {
        if (this.queries.WeekDay.value) {
          str =
            this.filtersConstants.WeekDay +
            this.queries.WeekDay.activeOperator +
            this.weekDays.indexOf(this.queries.WeekDay.value)
          array.push(str)
          this.activeFilter(this.filtersConstants.WeekDay, true)
        } else {
          this.activeFilter(this.filtersConstants.WeekDay, false)
        }
      }
      if (this.queries.CreatedBy) {
        if (this.queries.CreatedBy.value) {
          str =
            this.filtersConstants.CreatedBy +
            this.queries.CreatedBy.activeOperator +
            this.queries.CreatedBy.value
          array.push(str)
          this.activeFilter(this.filtersConstants.CreatedBy, true)
        } else {
          this.activeFilter(this.filtersConstants.CreatedBy, false)
        }
      }
      if (this.queries.ModifiedBy) {
        if (this.queries.ModifiedBy.value) {
          str =
            this.filtersConstants.ModifiedBy +
            this.queries.ModifiedBy.activeOperator +
            this.queries.ModifiedBy.value
          array.push(str)
          this.activeFilter(this.filtersConstants.ModifiedBy, true)
        } else {
          this.activeFilter(this.filtersConstants.ModifiedBy, false)
        }
      }
      if (this.queries.Duration) {
        if (this.queries.Duration.value) {
          str =
            this.filtersConstants.Duration +
            this.queries.Duration.activeOperator +
            this.queries.Duration.value
          array.push(str)
          this.activeFilter(this.filtersConstants.Duration, true)
        } else {
          this.activeFilter(this.filtersConstants.Duration, false)
        }
      }
      if (this.queries.NewsSource && this.queries.NewsSource.value) {
        str =
          this.filtersConstants.NewsSource +
          this.queries.NewsSource.activeOperator +
          this.queries.NewsSource.value
        array.push(str)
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
      if (this.queries.CreatedDate && this.queries.CreatedDate.value) {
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
      if (this.queries.ModifiedDate && this.queries.ModifiedDate.value) {
        this.activeFilter(this.filtersConstants.ModifiedDate, true)
      } else {
        this.activeFilter(this.filtersConstants.ModifiedDate, false)
      }
      if (this.queries.MaxResults) {
        if (this.$refs.infevents)
          this.$refs.infevents.pagination.itemsPerPage = this.queries.MaxResults
      }

      return array.join(',')
    },
    resetForm() {
      // this.filters = ''
    },
    activeFilter(value, active) {
      this.emisTemplDefs.vtable.headers.forEach((header) => {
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
    "cardTitle": "Emission Template",
    "weekDay": "Week Day",
    "location": "Location",
    "nameLabel": "Name",
    "modalTitle": "Emission Template",
    "editModalTitle": "Edit Emission Template",
    "headerElement": "Header",
    "description": "Description",
    "placeholderLoaction": "Enter a {key}...",
    "locationLabel": "Location",
    "otherReso": "Another Resources",
    "durationLabel": "Duration",

    "editTemplate": "Edit Template",
    "deleteTemplate": "Delete Template"
  },
  "es": {
    "cardTitle": "Plantilla de Emisión",
    "weekDay": "Día de la semana",
    "location": "Locación",
    "nameLabel": "Nombre",
    "modalTitle": "Plantilla de Emisión",
    "editModalTitle": "Editar Plantilla de Emisión",
    "headerElement": "Título",
    "description": "Descripción",
    "placeholderLoaction": "Introduzca una {key}...",
    "locationLabel": "Locación",
    "otherReso": "Otros Recursos",
    "durationLabel": "Duración",

    "editTemplate": "Editar Plantilla",
    "deleteTemplate": "Eliminar Plantilla"
  }
}
</i18n>
