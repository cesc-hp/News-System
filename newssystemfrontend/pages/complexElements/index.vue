<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="compEl"
        :data-url="complexElementUrl"
        :locale="$i18n.locale"
        v-bind="complexElementsDefs"
        :custom-headers="true"
        @emit-filter-form="showFilterForm"
      >
        <template #extra-header-buttons>
          <b-tooltip
            :label="$t('addComplexEl')"
            position="is-right"
            size="is-small"
            type="is-info"
          >
            <b-button
              rounded
              outlined
              class="table-buttons"
              type="is-info"
              icon-left="plus"
              @click="addComplexEl"
            />
          </b-tooltip>
        </template>
        <template #right-extra-header-content>
          <b-tooltip
            type="is-primary"
            :label="$t('filter')"
            size="is-small"
            class="filter-button"
          >
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="true"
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
        <template #extra-row-buttons="record">
          <div
            class="columns is-gapless is-mobile"
            style="justify-content: center; display: inline-flex"
          >
            <div
              v-for="(button, key) in vicon.buttons"
              :key="key"
              class="column"
            >
              <b-tooltip
                :disabled="!button.show"
                :type="button.tooltip.type"
                :label="button.tooltip.label"
                :position="button.tooltip.position"
              >
                <b-button
                  v-bind="button.props"
                  :class="vicon.class"
                  :rounded="vicon.roundedButtons"
                  :outlined="vicon.outlinedButtons"
                  :icon-left="button.name"
                  :type="button.type"
                  :size="vicon.size"
                  @click="button.action(record)"
                />
              </b-tooltip>
            </div>
          </div>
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
  FullDateTimePickerComponent,
  TextComponent,
  SelectComponent,
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'
import newsElementsMixin from '@/mixins/newsElementsMixin'
import TabsForm from '@/components/TabsForm'
import complexElementMixin from '@/mixins/complexElementMixin'

export default {
  name: 'ElementsPage',
  mixins: [newsElementsMixin, complexElementMixin, GenericFiltersMixin],
  data() {
    return {
      complexElementsDefs: {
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
              text: this.$t('codeLabel'),
              value: 'code',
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
                      Code: {
                        type: TextComponent,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('codeLabel'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('codeLabel').toLowerCase()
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
              text: this.$t('colorLabel'),
              value: 'color',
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
                useFilter: false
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
        vbtn: {
          create: {
            show: false
          }
        },
        vicon: {
          roundedButtons: true,
          size: 'is-small',
          // class: 'table-buttons',
          edit: {
            show: false
          },
          delete: {
            show: false
          }
        },
        title: this.$t('cardTitle'),
        modalTitle: this.$t('modalTitle'),
        editModalTitle: this.$t('editModalTitle'),
        headerIcon: 'bulletin-board'
      },
      vicon: {
        roundedButtons: true,
        size: 'is-small',
        class: 'table-buttons',
        buttons: [
          {
            name: 'pencil',
            type: 'is-primary',
            tooltip: {
              label: this.$t('editElement'),
              type: 'is-primary',
              position: 'is-top'
            },
            action: (row) => this.editComplexEl(row.record)
          },
          {
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteElement'),
              type: 'is-white',
              position: 'is-top'
            },
            action: (row) => this.deleteComplexEl(row)
          }
        ]
      },
      filters: '',
      filtersCount: 0,
      filtersConstants: {
        Name: 'name',
        Code: 'code',
        Template: 'templateId',
        CreatedBy: 'createdBy',
        CreatedDate: 'createdDate',
        ModifiedBy: 'modifiedBy',
        ModifiedDate: 'modifiedDate'
      },
      filterForm: {
        EmissionFilter: {
          title: this.$t('cardTitle'),
          icon: 'bulletin-board',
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
            Code: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('codeLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('codeLabel').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Template: {
              type: SelectComponent,
              default: '',
              value: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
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
  head() {
    return {
      title: this.$config.appName
    }
  },
  computed: {
    titleStack() {
      return ['Admin', 'Tables']
    }
  },
  watch: {
    elTemplates(newVal) {
      this.complexElementForm.templateId['field-input'].optionItems = newVal
      this.filterForm.EmissionFilter.form.Template['field-input'].optionItems =
        newVal
    }
  },
  created() {
    this.prepareTabsForm()
    this.loadTemplates()
  },
  methods: {
    editComplexEl(record) {
      this.filters = ''
      Object.keys(this.complexElementForm).forEach((key) => {
        this.complexElementForm[key].value = record[key]
      })
      this.complexElementForm.templateId.readonly = true

      this.$buefy.modal.open({
        parent: this,
        component: TabsForm,
        props: {
          form: this.complexElementForm,
          tabs: this.tabs,
          cardTitle: this.$t('complexElements'),
          cardSubtitle: this.$t('edit', {
            element: null
          }),
          locale: this.$i18n.locale,
          cardWidth: 550,
          currentTab: this.currentTab,
          submitUrl: this.complexElementUrl,
          editionMode: true
        },
        events: {
          'form-saved': this.onFormSave,
          'form-close': this.onFormClose,
          tabChange: (val) => (this.currentTab = val)
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    deleteComplexEl(record) {
      this.filters = ''
      this.$buefy.dialog.confirm({
        message: this.$t('confirmMssg'),
        type: 'is-danger',
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        onCancel: () => {},
        onConfirm: () =>
          this.$axios
            .delete(`${this.complexElementUrl}/${record.record.id}`)
            .then((response) => {
              this.reload = true
              setTimeout(() => {
                this.reload = false
                this.$buefy.toast.open({
                  message: this.$t('deleteSuccess'),
                  type: 'is-success'
                })
              }, 100)
            })
            .catch((error) => {
              this.$buefy.toast.open({
                message: error.message,
                type: 'is-danger'
              })
            })
      })
    },
    onFormSave() {
      this.reload = true
      setTimeout(() => {
        this.reload = false
      }, 100)
    },
    onFormClose() {
      this.resetTabs()
      this.complexElementForm.templateId.readonly = false
    },
    showFilterForm(value) {
      const field = this.complexElementsDefs.vtable.headers.find(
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
          filterType: 'complex',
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
          'count-results': (q) => this.countResults(q, this.complexElementUrl),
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
    resetForm() {
      // this.filters = ''
    },
    generateUrlFilters() {
      const array = []
      let str = ''
      const dateQueries = {}
      dateQueries.CreatedDate = { ...this.queries.CreatedDate }
      dateQueries.ModifiedDate = { ...this.queries.ModifiedDate }
      delete this.queries.CreatedDate
      delete this.queries.ModifiedDate

      str = this.urlFilters(this.queries, this.filtersConstants, 'compEl')

      if (this.queries.Name && this.queries.Name.value) {
        this.activeFilter(this.filtersConstants.Name, true)
      } else {
        this.activeFilter(this.filtersConstants.Name, false)
      }
      if (this.queries.Code && this.queries.Code.value) {
        this.activeFilter(this.filtersConstants.Code, true)
      } else {
        this.activeFilter(this.filtersConstants.Code, false)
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
      array.push(str)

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

      return array.join(',')
    },
    activeFilter(value, active) {
      this.complexElementsDefs.vtable.headers.forEach((header) => {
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
    "cardTitle": "Complex Elements",
    "modalTitle": "Complex Element",
    "editModalTitle": "Edit Complex Element",
    "addComplexEl": "Add Complex Element",
    "durationLabel": "Duration",
    "startLabel": "Start By",
    "endLabel": "Ends In",
    "routeLabel": "Route",
    "headerElement": "Header",
    "description": "Description",
    "resolutionLabel": "Resolution",
    "backLabel": "Background",
    "titleLabel": "Title",
    "closeUpLabel": "Close Up",
    "backgroundLabel": "Background",
    "nameLabel": "Name",
    "codeLabel": "Element Code",
    "colorLabel": "Color",
    "editElement": "Edit Element",
    "deleteElement": "Delete Element"
  },
  "es": {
    "cardTitle": "Elementos Complejos",
    "modalTitle": "Elemento Complejo",
    "editModalTitle": "Editar Elemento Complejo",
    "addComplexEl": "Agregar Elemento Complejo",
    "durationLabel": "Duración",
    "startLabel": "Empieza por",
    "endLabel": "Termina en",
    "routeLabel": "Ruta",
    "headerElement": "Título",
    "description": "Descripción",
    "resolutionLabel": "Resolución",
    "backLabel": "Fondo",
    "titleLabel": "Título",
    "closeUpLabel": "Primer Plano",
    "backgroundLabel": "Último Plano",
    "nameLabel": "Nombre",
    "codeLabel": "Código del Elemento",
    "colorLabel": "Color",
    "editElement": "Editar Elemento",
    "deleteElement": "Eliminar Elemento"
  }
}
</i18n>
