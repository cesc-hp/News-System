<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="emissionContainer"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="resourDefs"
        :custom-headers="true"
        @emit-filter-form="showFilterForm"
      >
        <template #extra-header-buttons>
          <template v-for="(button, key) in resourDefs.vbuttons.buttons">
            <b-tooltip
              :key="key"
              :disabled="!button.show"
              :type="button.tooltip.type"
              :label="button.tooltip.label"
              :position="button.tooltip.position"
              :size="resourDefs.vbuttons.size"
            >
              <b-button
                v-bind="button.props"
                :class="resourDefs.vbuttons.class"
                :rounded="resourDefs.vbuttons.roundedButtons"
                :outlined="resourDefs.vbuttons.outlinedButtons"
                :icon-left="button.icon"
                :type="button.type"
                @click="button.action"
              />
            </b-tooltip>
          </template>
        </template>
        <template #extra-row-buttons="record">
          <div class="columns is-gapless is-mobile">
            <div
              v-for="(button, key) in vrowButtons.buttons"
              :key="key"
              class="column"
            >
              <b-tooltip
                :type="button.tooltip.type"
                :label="button.tooltip.label"
                :position="button.tooltip.position"
              >
                <b-button
                  v-bind="button.props"
                  :class="vrowButtons.class"
                  :rounded="vrowButtons.roundedButtons"
                  :outlined="vrowButtons.outlinedButtons"
                  :icon-left="button.icon"
                  :type="button.type"
                  :size="vrowButtons.size"
                  @click="button.action(record)"
                />
              </b-tooltip>
            </div>
          </div>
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
  DateColumnComponent,
  DynamicForm,
  BoolToTextColumnComponent,
  GenericFiltersMixin,
  TextComponent,
  FullDateTimePickerComponent,
  RadioPicker,
  TreeNodePicker,
  TimeComponent
} from 'premium-tesh-ui-lib'
import InputSuggestComponent from '@/components/InputSuggestComponent'
import emissionMixin from '@/mixins/emissionMixin'
import dayjs from '~/node_modules/dayjs'
const duration = require('dayjs/plugin/duration')
dayjs.extend(duration)

export default {
  name: 'Emission',
  mixins: [GenericFiltersMixin, emissionMixin],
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
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('startDateTime'),
              value: 'startDateTime',
              align: 'left',
              sortable: true,
              render: {
                type: DateColumnComponent,
                props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT }
              },
              filter: {
                useFilter: true,
                isActive: false,
                filterForm: {
                  TextFilter: {
                    title: this.$t('cardTitle'),
                    icon: 'text-box',
                    form: {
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
                      }
                    }
                  }
                }
              }
            },
            {
              text: this.$t('endDateTime'),
              value: 'endDateTime',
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
                          itemExpandedIcon: 'office-building-marker-outline',
                          showClearIcon: true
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
              text: this.$t('templateLabel'),
              value: 'template',
              align: 'left',
              sortable: true,
              rendervalue: (value) => {
                return value || '---'
              },
              filter: {
                useFilter: false
              }
            },
            {
              text: this.$t('archivedEmission'),
              value: 'archived',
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
          class: 'table-buttons is-mobile',
          edit: {
            show: false
          },
          delete: {
            show: false
          }
        },
        vbuttons: {
          roundedButtons: true,
          outlinedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          buttons: [
            {
              show: true,
              icon: 'content-duplicate',
              type: 'is-info',
              tooltip: {
                label: this.$t('creatXtempl'),
                type: 'is-info',
                position: 'is-top'
              },
              action: () => {
                this.emissionXTempl()
              }
            }
          ]
        },
        title: this.$t('cardTitle'),
        modalTitle: this.$t('modalTitle'),
        editModalTitle: this.$t('editModalTitle'),
        headerIcon: 'television-classic',
        form: {
          // id: {
          //   type: null,
          //   'field-wrapper': { style: 'display: none' }
          // },
          // templates: {
          //   type: SelectComponent,
          //   default: null,
          //   value: null,
          //   'field-wrapper': { class: 'is-12', style: 'display: none' },
          //   'field-input': {
          //     label: this.$t('templateLabel'),
          //     placeholder: this.$t('placeholder', {
          //       key: this.$t('templateLabel').toLowerCase()
          //     }),
          //     optionItems: [],
          //     optionId: 'id',
          //     optionName: 'name',
          //     isRequired: false,
          //     expanded: true
          //   },
          //   save: (v) => {
          //     if (this.resourDefs.form.stepOutline.value)
          //       this.resourDefs.form.stepOutline.value.emissionTemplateId = v
          //   }
          // },
          // name: {
          //   type: TextComponent,
          //   value: '',
          //   default: '',
          //   'field-wrapper': { class: 'is-12' },
          //   'field-input': {
          //     label: this.$t('nameLabel'),
          //     placeholder: this.$t('placeholderName', {
          //       key: this.$t('nameLabel').toLowerCase()
          //     })
          //   }
          // },
          // startDateTime: {
          //   type: DateTimeComponent,
          //   default: null,
          //   'field-wrapper': { class: 'is-12' },
          //   'field-input': {
          //     label: this.$t('startDateTime'),
          //     expanded: true,
          //     placeholder: this.$t('placeholder', {
          //       key: this.$t('startDateTime').toLowerCase()
          //     }),
          //     appendToBody: true,
          //     format: 'DD/MM/YYYY HH:mm:ss A',
          //     showClearButton: true,
          //     showNowButton: true,
          //     locale: this.$i18n.locale
          //   },
          //   render: (v) => {
          //     return v ? new Date(v) : null
          //   },
          //   save: (v) => {
          //     const date = dayjs(v)
          //     const show = new Date(v).setUTCHours(date.get('hours'))
          //     return new Date(show)
          //   }
          // },
          // duration: {
          //   type: TimeComponent,
          //   value: '',
          //   default: '',
          //   'field-wrapper': { class: 'is-12' },
          //   'field-input': {
          //     label: this.$t('durationLabel'),
          //     placeholder: this.$t('placeholder', {
          //       key: this.$t('durationLabel').toLowerCase()
          //     }),
          //     showClearButton: true
          //   },
          //   save: (v) => {
          //     return (
          //       v.getHours() * 3600000 +
          //       v.getMinutes() * 60000 +
          //       v.getSeconds() * 1000 +
          //       0
          //     )
          //   }
          // },
          // locationId: {
          //   type: TreeNodePicker,
          //   'field-wrapper': { class: 'is-12' },
          //   'field-input': {
          //     label: this.$tc('location', 1),
          //     expanded: true,
          //     horizontal: true,
          //     placeholder: this.$t('placeholder', {
          //       key: this.$tc('location', 1).toLowerCase()
          //     }),
          //     propertyNames: { text: 'name' },
          //     treeData: this.$store.state.locationNodes,
          //     maxHeight: 220,
          //     itemNoChildrenIcon: 'tag-text',
          //     itemCollapsedIcon: 'office-building-marker',
          //     itemExpandedIcon: 'office-building-marker-outline'
          //   },
          //   render: (v) => {
          //     return v ? { node: { id: v } } : null
          //   },
          //   save: (v) => (v ? v.node.id : 0)
          // },
          // locationName: {
          //   type: null,
          //   'field-wrapper': { style: 'display: none' },
          //   render: (v) => {
          //     if (this.resourDefs.form.locationId.value)
          //       Object.assign(this.resourDefs.form.locationId.value.node, {
          //         name: v
          //       })
          //   }
          // },
          // archived: {
          //   type: SwitchComponent,
          //   default: '',
          //   'field-wrapper': { class: 'is-12', style: 'display: none' },
          //   'field-input': {
          //     label: this.$t('store'),
          //     trueObject: {
          //       value: true,
          //       label: '',
          //       tooltip: ''
          //     },
          //     falseObject: {
          //       value: false,
          //       tooltip: this.$t('archivedEmission')
          //     }
          //   },
          //   save: (v) => {
          //     return v || false
          //   }
          // },
          // stepOutline: {
          //   type: null,
          //   value: { emissionTemplateId: 1, events: [] },
          //   'field-wrapper': { class: 'is-12', style: 'display: none' }
          // }
        }
      },
      vrowButtons: {
        roundedButtons: true,
        outlinedButtons: false,
        size: 'is-small',
        class: 'table-buttons',
        buttons: [
          {
            show: true,
            icon: 'pencil',
            type: 'is-primary',
            tooltip: {
              label: this.$t('editButton'),
              type: 'is-primary',
              position: 'is-top'
            },
            action: (record) => {
              this.editEmission(record.record)
            }
          },
          {
            show: true,
            icon: 'trash-can-outline',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteButton'),
              type: 'is-danger',
              position: 'is-top'
            },
            action: (record) => {
              this.deleteEmission(record.record)
            }
          },
          {
            show: true,
            icon: 'layers-triple',
            type: 'is-info',
            tooltip: {
              label: this.$t('goEscaleta'),
              type: 'is-info',
              position: 'is-top'
            },
            action: (record) => {
              this.goToEscaleta(record.record)
            }
          }
        ]
      },
      reload: false,
      filters: '',
      filtersCount: 0,
      templates: []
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
      return this.reload
        ? ''
        : this.filters !== ''
        ? `/Emission?filters=${this.filters}`
        : `/Emission`
    },
    locationUrl() {
      return `/Location`
    },
    templateUrl() {
      return `/EmissionTemplate`
    }
  },
  watch: {
    'resourDefs.form.templates.value'(newVal) {
      if (newVal) {
        const temp = this.templates.filter((t) => t.id === newVal)[0]
        this.form.duration.value = temp.duration
        this.form.duration.readonly = true
        this.form.locationId.value = {
          node: { id: temp.locationId, name: temp.locationName }
        }
        this.form.locationName.value = temp.locationName
        this.form.locationId.readonly = true
      } else {
        this.form.locationId.readonly = false
        this.form.duration.readonly = false
      }
    }
  },
  created() {
    this.resourDefs.form = this.form
    this.loadTemplate()
  },
  methods: {
    async loadTemplate() {
      await this.$axios
        .get(this.templateUrl)
        .then((response) => {
          this.templates = response.data.results
          this.form.templates['field-input'].optionItems = response.data.results
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: `Error: ${error.message}`,
            type: 'is-danger'
          })
        })
    },
    emissionXTempl() {
      this.hideTemplateField()
      this.form.templates['field-wrapper'].style = 'display: inline'
      this.setFormValues()

      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.resourDefs.form,
          cardTitle: this.$t('cardTitle'),
          cardSubtitle: this.$t('creatXtempl'),
          submitUrl: this.getBasePath,
          editionMode: false,
          isInModal: true,
          locale: this.$i18n.locale
        },
        events: {
          'form-saved': () => {
            this.hideTemplateField()
            this.successfullOperation('create')
          },
          'form-close': this.hideTemplateField,
          'form-error': this.hideTemplateField
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    successfullOperation(opKey) {
      this.$buefy.toast.open({
        message: this.$t(opKey + 'Sucess'),
        type: 'is-success'
      })
      this.reload = true
      setTimeout(() => {
        this.reload = false
      }, 100)
    },
    editEmission(emission) {
      this.setFormValues(emission)
      this.form.archived['field-wrapper'].style = 'display: inline'

      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.resourDefs.form,
          cardTitle: this.$t('cardTitle'),
          submitUrl: this.getBasePath,
          editionMode: true,
          isInModal: true,
          locale: this.$i18n.locale
        },
        events: {
          'form-saved': () => {
            this.successfullOperation('edit')
            this.hideArchivedField()
          },
          'form-close': this.hideArchivedField,
          'form-error': this.hideArchivedField
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    deleteEmission(emission) {
      this.$buefy.dialog.confirm({
        message: this.$t('confirmMssg'),
        type: 'is-danger',
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        onCancel: () => {},
        onConfirm: () =>
          this.$axios
            .delete(`${this.getBasePath}/${emission.id}`)
            .then((response) => {
              this.successfullOperation('delete')
            })
            .catch((error) => {
              this.$buefy.toast.open({
                message: error.message,
                type: 'is-danger'
              })
            })
      })
    },
    goToEscaleta(emission) {
      this.$store.commit('updateSelectedEmission', {
        id: emission.id,
        name: emission.name,
        start: emission.startDateTime,
        end: emission.endDateTime
      })
      this.$cookies.setCookie(
        'selected-emission',
        JSON.stringify({
          id: emission.id,
          name: emission.name,
          start: emission.startDateTime,
          end: emission.endDateTime
        })
      )
      this.$store.commit('updateSelectedTemplate', null)
      this.$router.push({ path: '/rundown' })
    },
    updateFilters(queries) {
      this.queries = { ...this.queries, ...queries }
      this.filters = this.generateUrlFilters()
    },
    resetForm() {
      // this.filters = ''
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Emission",
    "modalTitle": "Emission",
    "editModalTitle": "Edit Emission",
    "placeholderName": "Enter {key}...",
    "creatXtempl": "Create By Template",
    "store": "Store",
    "timeEm": "Time Emission",

    "goEscaleta": "Go to Escaleta",
    "editEmission": "Edit Emission",
    "deleteEmission": "Delete Emission",
    "eventsCount": "Number of events"
  },
  "es": {
    "cardTitle": "Emisión",
    "modalTitle": "Emisión",
    "editModalTitle": "Editar Emisión",
    "placeholderName": "Introduzca un {key}...",
    "creatXtempl": "Crear Por Plantilla",
    "store": "Archivar",
    "timeEm": "Tiempo de Emisión",

    "goEscaleta": "Ir a escaleta",
    "editEmission": "Editar Emisión",
    "deleteEmission": "Eliminar Emisión",
    "eventsCount": "Cantidad de Eventos"
  }
}
</i18n>
