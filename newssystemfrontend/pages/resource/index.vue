<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="resources"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="resourDefs"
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
              :rounded="resourDefs.vbuttons.roundedButtons"
              :outlined="resourDefs.vbuttons.outlinedButtons"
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
  SelectComponent,
  TreeNodePicker,
  DateColumnComponent,
  AdvancedFilterComponent,
  FullDateTimePickerComponent,
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'

export default {
  name: 'Resource',
  mixins: [GenericFiltersMixin],
  data() {
    return {
      resourDefs: {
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
                          placeholder: this.$t('placeholderName', {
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
              text: this.$t('departureLabel'),
              value: 'departureName',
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
                      DepartureId: {
                        type: SelectComponent,
                        default: '',
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('departureLabel'),
                          expanded: true,
                          placeholder: this.$t('placeholder', {
                            key: this.$t('departureLabel').toLowerCase()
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
              text: this.$tc('location', 1),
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
                          placeholder: this.$t('placeholderName', {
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
                          placeholder: this.$t('placeholderName', {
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
                          placeholder: this.$t('placeholderName', {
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
                          placeholder: this.$t('placeholderName', {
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
              label: this.$t('editResource'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteResource'),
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
        headerIcon: 'youtube-studio',
        form: {
          name: {
            type: TextComponent,
            value: 'name',
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('nameLabel'),
              placeholder: this.$t('placeholderName', {
                key: this.$t('nameLabel').toLowerCase()
              })
            }
          },
          departureId: {
            type: SelectComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('departureLabel'),
              expanded: true,
              placeholder: this.$t('placeholder', {
                key: this.$t('departureLabel').toLowerCase()
              }),
              optionId: 'id',
              optionName: 'name',
              optionItems: []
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
              Object.assign(this.resourDefs.form.locationId.value.node, {
                name: v
              })
            }
          }
        }
      },
      filterForm: {
        ResourcesFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          form: {
            Name: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('nameLabel'),
                placeholder: this.$t('placeholderName', {
                  key: this.$t('nameLabel').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            CreatedBy: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('createdBy'),
                placeholder: this.$t('placeholderName', {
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
                placeholder: this.$t('placeholderName', {
                  key: this.$t('value').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        OtherResFilter: {
          title: this.$t('otherReso'),
          icon: 'youtube-studio',
          form: {
            DepartureId: {
              type: SelectComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('departureLabel'),
                expanded: true,
                placeholder: this.$t('placeholder', {
                  key: this.$t('departureLabel').toLowerCase()
                }),
                optionId: 'id',
                optionName: 'name',
                optionItems: [],
                showClearIcon: true
              }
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
                placeholder: this.$t('placeholderName', {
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
                placeholder: this.$t('placeholderName', {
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
        DepartureId: 'departureId',
        LocationName: 'locationName',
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
        ? `/EmissionResource?filters=${this.filters}`
        : `/EmissionResource`
    },
    departuresUrl() {
      return `/Departure`
    },
    locationUrl() {
      return `/Location`
    }
  },
  async created() {
    await this.$axios
      .get(this.departuresUrl)
      .then((response) => {
        this.resourDefs.form.departureId['field-input'].optionItems =
          response.data.results
        this.filterForm.OtherResFilter.form.DepartureId[
          'field-input'
        ].optionItems = response.data.results
        this.resourDefs.vtable.headers.forEach((field) => {
          if (field.value === 'departureName') {
            field.filter.filterForm.TextFilter.form.DepartureId[
              'field-input'
            ].optionItems = response.data.results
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
  methods: {
    showFilterForm(value) {
      const field = this.resourDefs.vtable.headers.find(
        (el) => el.value === value
      )
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: field ? field.filter.filterForm : this.filterForm,
          isInModal: true,
          filterType: 'resources',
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
      if (this.queries.DepartureId) {
        if (this.queries.DepartureId.value) {
          str =
            this.filtersConstants.DepartureId +
            this.queries.DepartureId.activeOperator +
            this.queries.DepartureId.value
          array.push(str)
          this.activeFilter('departureName', true)
        } else {
          this.activeFilter('departureName', false)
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
        if (this.$refs.resourDefs)
          this.$refs.resourDefs.pagination.itemsPerPage =
            this.queries.MaxResults
      }

      return array.join(',')
    },
    resetForm() {
      // this.filters = ''
    },
    activeFilter(value, active) {
      this.resourDefs.vtable.headers.forEach((header) => {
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
    "cardTitle": "Emission Resource",
    "modalTitle": "Emission Resource",
    "editModalTitle": "Edit Emission Resource",

    "placeholderName": "Enter {key}...",
    "nameLabel": "Name",
    "departureLabel": "Departure",
    "locationLabel": "Location",
    "otherReso": "Another Resources",

    "deleteResource": "Deleted Recurso",
    "editResource": "Edit Rercuso"
  },
  "es": {
    "cardTitle": "Recursos de Emisión",
    "modalTitle": "Recursos de Emisión",
    "editModalTitle": "Editar Recursos de Emisión",

    "placeholder": "Introduzca una {key}...",
    "placeholderName": "Introduzca {key}...",
    "nameLabel": "Nombre",
    "departureLabel": "Salida",
    "locationLabel": "Locación",
    "otherReso": "Otros Recuros",

    "deleteResource": "Eliminar Recurso",
    "editResource": "Editar Rercuso"
  }
}
</i18n>
