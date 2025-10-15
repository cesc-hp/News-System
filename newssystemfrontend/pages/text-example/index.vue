<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="crowl"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="textDefs"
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
              :rounded="textDefs.vbuttons.roundedButtons"
              :outlined="textDefs.vbuttons.outlinedButtons"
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
  GenericFiltersMixin,
  TYPE_TEXT,
  TYPE_FULLDATETIME,
  AdvancedFilterComponent
} from 'premium-tesh-ui-lib'
// import AdvancedFilterComponent from '@/components/AdvancedFilterComponent.vue'
import newsElementsMixin from '@/mixins/newsElementsMixin'

export default {
  name: 'TextPage',
  components: {
    // ServerTableExample
  },
  mixins: [newsElementsMixin, GenericFiltersMixin],
  data() {
    return {
      textDefs: {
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
                    fields: {
                      Name: {
                        fieldType: TYPE_TEXT,
                        label: this.$t('nameLabel'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('nameLabel').toLowerCase()
                        }),
                        activeOperator: '=='
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('text'),
              value: 'text',
              align: 'left',
              sortable: true,
              render: {
                type: LargeTextColumnComponent,
                props: {
                  showDisplayButton: true,
                  showCopyButton: false,
                  content: this.$t('text'),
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
                    fields: {
                      Text: {
                        fieldType: TYPE_TEXT,
                        label: this.$t('text'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('text').toLowerCase()
                        }),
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
                    fields: {
                      CreatedBy: {
                        fieldType: TYPE_TEXT,
                        label: this.$t('createdBy'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('value').toLowerCase()
                        }),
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
                    fields: {
                      CreatedDate: {
                        fieldType: TYPE_FULLDATETIME,
                        label: this.$t('createDateTime'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('createDateTime').toLowerCase()
                        }),
                        value: null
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
                    fields: {
                      ModifiedBy: {
                        fieldType: TYPE_TEXT,
                        label: this.$t('modifiedBy'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('value').toLowerCase()
                        }),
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
                    fields: {
                      ModifiedDate: {
                        fieldType: TYPE_FULLDATETIME,
                        label: this.$t('modifiedDateTime'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('modifiedDateTime').toLowerCase()
                        }),
                        value: null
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
          ],
          footer: false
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
              label: this.$t('editText'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteText'),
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
        headerIcon: 'text-box',
        form: {}
      },
      filterForm: {
        TextFilter: {
          title: this.$t('cardTitle'),
          icon: 'text-box',
          fields: {
            Name: {
              fieldType: TYPE_TEXT,
              label: this.$t('nameLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('nameLabel').toLowerCase()
              }),
              activeOperator: '=='
            },
            Text: {
              fieldType: TYPE_TEXT,
              label: this.$t('text'),
              placeholder: this.$t('placeholder', {
                key: this.$t('text').toLowerCase()
              }),
              activeOperator: '=='
            }
          }
        },
        UserFilter: {
          title: this.$t('users'),
          icon: 'account',
          fields: {
            CreatedBy: {
              fieldType: TYPE_TEXT,
              label: this.$t('createdBy'),
              placeholder: this.$t('placeholder', {
                key: this.$t('value').toLowerCase()
              }),
              activeOperator: '=='
            },
            ModifiedBy: {
              fieldType: TYPE_TEXT,
              label: this.$t('modifiedBy'),
              placeholder: this.$t('placeholder', {
                key: this.$t('value').toLowerCase()
              }),
              activeOperator: '=='
            }
          }
        },
        DatesFilter: {
          title: this.$t('dates'),
          icon: 'calendar',
          fields: {
            CreatedDate: {
              fieldType: TYPE_FULLDATETIME,
              label: this.$t('createDateTime'),
              placeholder: this.$t('placeholder', {
                key: this.$t('createDateTime').toLowerCase()
              }),
              value: null
            },
            ModifiedDate: {
              fieldType: TYPE_FULLDATETIME,
              label: this.$t('modifiedDateTime'),
              placeholder: this.$t('placeholder', {
                key: this.$t('modifiedDateTime').toLowerCase()
              }),
              value: null
            }
          }
        }
      },
      filters: '',
      filtersCount: 0,
      filtersConstants: {
        Name: 'name',
        Text: 'text',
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
        ? `/TextElemet?filters=${this.filters}`
        : `/TextElemet`
    }
  },
  created() {
    this.textDefs.form = this.TextForm
  },
  methods: {
    showFilterForm(value) {
      const field = this.textDefs.vtable.headers.find(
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
          filterType: 'text',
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
      console.log(this.filters)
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
      if (this.queries.Text) {
        if (this.queries.Text.value) {
          str =
            this.filtersConstants.Text +
            this.queries.Text.activeOperator +
            this.queries.Text.value
          array.push(str)
          this.activeFilter(this.filtersConstants.Text, true)
        } else {
          this.activeFilter(this.filtersConstants.Text, false)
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
        console.log(
          'esto es createDate ' + JSON.stringify(this.queries.CreatedDate)
        )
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
        console.log(
          'esto es createDate ' + JSON.stringify(this.queries.ModifiedDate)
        )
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
      this.textDefs.vtable.headers.forEach((header) => {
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
    "cardTitle": "Text",
    "modalTitle": "Text",
    "editModalTitle": "Edit Text",
    "nameLabel": "Name",
    "editText": "Edit Text",
    "deleteText": "Delete Text"
  },
  "es": {
    "cardTitle": "Texto",
    "modalTitle": "Texto",
    "editModalTitle": "Editar Texto",
    "nameLabel": "Nombre",
    "editText": "Editar Texto",
    "deleteText": "Eliminar Texto"
  }
}
</i18n>
