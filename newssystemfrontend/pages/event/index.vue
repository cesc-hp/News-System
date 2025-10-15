<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="infevents"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="infEventsDefs"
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
              :rounded="infEventsDefs.vbuttons.roundedButtons"
              :outlined="infEventsDefs.vbuttons.outlinedButtons"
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
  LargeTextColumnComponent,
  DateColumnComponent,
  AdvancedFilterComponent,
  TextComponent,
  SelectComponent,
  GenericFiltersMixin,
  FullDateTimePickerComponent
} from 'premium-tesh-ui-lib'
import InfEventsMixin from '@/mixins/InfEventsMixin'

export default {
  name: 'Event',
  mixins: [InfEventsMixin, GenericFiltersMixin],
  data() {
    return {
      infEventsDefs: {
        vtable: {
          draggable: false,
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
              text: this.$t('emissionLabel'),
              value: 'firstEmissionName',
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
                      FirstEmissionId: {
                        type: SelectComponent,
                        default: '',
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('emissionLabel'),
                          expanded: true,
                          placeholder: this.$t('placeholderSelect', {
                            key: this.$t('emissionLabel').toLowerCase()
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
              text: this.$t('newsTextLabel'),
              value: 'newsText',
              align: 'left',
              sortable: true,
              render: {
                type: LargeTextColumnComponent,
                props: {
                  showDisplayButton: true,
                  showCopyButton: false,
                  content: this.$t('newsTextLabel'),
                  locale: this.$i18n.locale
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
                      NewsId: {
                        type: SelectComponent,
                        default: '',
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('newsTextLabel'),
                          expanded: true,
                          placeholder: this.$t('placeholderSelect', {
                            key: this.$t('newsTextLabel').toLowerCase()
                          }),
                          optionId: 'id',
                          optionName: 'text',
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
              text: this.$t('newsSourceLabel'),
              value: 'newsSource',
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
                      NewsSource: {
                        type: TextComponent,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('newsSourceLabel'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('newsSourceLabel').toLowerCase()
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
              label: this.$t('editEvents'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteEvents'),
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
        headerIcon: 'calendar-multiple',
        form: {}
      },
      filterForm: {
        EmissionFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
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
            FirstEmissionId: {
              type: SelectComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('emissionLabel'),
                expanded: true,
                placeholder: this.$t('placeholderSelect', {
                  key: this.$t('emissionLabel').toLowerCase()
                }),
                optionId: 'id',
                optionName: 'name',
                optionItems: [],
                showClearIcon: true
              }
            }
          }
        },
        NewsFilter: {
          title: this.$t('newsTextLabel'),
          icon: 'newspaper-variant-outline',
          form: {
            NewsId: {
              type: SelectComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('newsTextLabel'),
                expanded: true,
                placeholder: this.$t('placeholderSelect', {
                  key: this.$t('newsTextLabel').toLowerCase()
                }),
                optionId: 'id',
                optionName: 'text',
                optionItems: [],
                showClearIcon: true
              }
            },
            NewsSource: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('newsSourceLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('newsSourceLabel').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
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
        FirstEmissionId: 'firstEmissionId',
        NewsId: 'newsId',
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
      return this.filters !== '' ? `/Event?filters=${this.filters}` : `/Event`
    },
    emissionsUrl() {
      return `/Emission`
    }
  },
  created() {
    this.infEventsDefs.form = this.EventForm
    this.loadNews()
    this.loadEmissions()
  },
  methods: {
    async loadEmissions() {
      await this.$axios
        .get(this.emissionsUrl)
        .then((response) => {
          this.filterForm.EmissionFilter.form.FirstEmissionId[
            'field-input'
          ].optionItems = response.data.results
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: `Error: ${error.message}`,
            type: 'is-danger'
          })
        })
    },
    showFilterForm(value) {
      const field = this.infEventsDefs.vtable.headers.find(
        (el) => el.value === value
      )
      if (field && field.value === 'firstEmissionId') {
        field.filter.filterForm.TextFilter.form.FirstEmissionId[
          'field-input'
        ].optionItems = this.weekDays
      }
      if (field && field.value === 'newsId') {
        field.filter.filterForm.TextFilter.form.NewsId[
          'field-input'
        ].optionItems = this.EventForm.newsId['field-input'].optionItems
      }
      this.filterForm.NewsFilter.form.NewsId['field-input'].optionItems =
        this.EventForm.newsId['field-input'].optionItems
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
      if (this.queries.FirstEmissionId) {
        if (this.queries.FirstEmissionId.value) {
          str =
            this.filtersConstants.FirstEmissionId +
            this.queries.FirstEmissionId.activeOperator +
            this.queries.FirstEmissionId.value
          array.push(str)
          this.activeFilter(this.filtersConstants.FirstEmissionId, true)
        } else {
          this.activeFilter(this.filtersConstants.FirstEmissionId, false)
        }
      }
      if (this.queries.NewsId) {
        if (this.queries.NewsId.value) {
          str =
            this.filtersConstants.NewsId +
            this.queries.NewsId.activeOperator +
            this.queries.NewsId.value
          array.push(str)
          this.activeFilter(this.filtersConstants.NewsId, true)
        } else {
          this.activeFilter(this.filtersConstants.NewsId, false)
        }
      }
      if (this.queries.NewsSource) {
        if (this.queries.NewsSource.value) {
          str =
            this.filtersConstants.NewsSource +
            this.queries.NewsSource.activeOperator +
            this.queries.NewsSource.value
          array.push(str)
          this.activeFilter(this.filtersConstants.NewsSource, true)
        } else {
          this.activeFilter(this.filtersConstants.NewsSource, false)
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
        if (this.$refs.infevents)
          this.$refs.infevents.pagination.itemsPerPage = this.queries.MaxResults
      }

      return array.join(',')
    },
    resetForm() {
      // this.filters = ''
    },
    activeFilter(value, active) {
      this.infEventsDefs.vtable.headers.forEach((header) => {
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
    "cardTitle": "Informative Events",
    "stateLabel": "Event State",
    "emissionLabel": "First Emission",
    "nameLabel": "Name",
    "newsTextLabel": "News",
    "newsSourceLabel": "News Source",
    "modalTitle": "Informative Events",
    "editModalTitle": "Edit Informative Events",
    "headerElement": "Header",
    "placeholderSelect": "Select a {key}...",

    "dates": "Emision Dates",
    "editEvents": "Edit Event",
    "deleteEvents": "Delete Event"
  },
  "es": {
    "cardTitle": "Eventos Informativos",
    "stateLabel": "Estado de Aprobación",
    "emissionLabel": "Primera Emisión",
    "nameLabel": "Nombre",
    "newsTextLabel": "Noticia",
    "newsSourceLabel": "Fuente de la Noticia",
    "modalTitle": "Eventos Informativos",
    "editModalTitle": "Editar Eventos Informativos",
    "headerElement": "Título",
    "placeholderSelect": "Seleccione una {key}...",

    "dates": "Fechas de Emisión",
    "editEvents": "Editar Evento",
    "deleteEvents": "Eliminar Evento"
  }
}
</i18n>
