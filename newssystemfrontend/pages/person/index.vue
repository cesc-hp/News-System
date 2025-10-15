<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="users"
        :locale="$i18n.locale"
        :data-url="getBasePath"
        v-bind="personDefs"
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
              :rounded="personDefs.vbuttons.roundedButtons"
              :outlined="personDefs.vbuttons.outlinedButtons"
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
  TagListComponent,
  // BoolToTextColumnComponent,
  ImageColumnComponent,
  CheckboxPicker,
  SelectComponent,
  UserAvatar,
  // NumberComponent,
  DateColumnComponent,
  ContentButtonColumnComponent,
  FullDateTimePickerComponent,
  AdvancedFilterComponent,
  GenericFiltersMixin,
  ObfuscateDetailComponent
} from 'premium-tesh-ui-lib'
import personMixin from '@/mixins/personMixin.js'

export default {
  name: 'Person',
  meta: { requiresAdmin: true },
  mixins: [personMixin, GenericFiltersMixin],
  data() {
    return {
      personDefs: {
        vtable: {
          headers: [
            {
              text: this.$t('avatar'),
              value: 'avatarStr',
              align: 'left',
              sortable: false,
              render: {
                type: ImageColumnComponent,
                props: { basePath: null }
              },
              filter: {
                useFilter: false
              }
            },
            {
              text: this.$t('personNames'),
              value: 'names',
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
                      Names: {
                        type: TextComponent,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('personNames'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('personNames').toLowerCase()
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
              text: this.$t('lastNames'),
              value: 'lastNames',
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
                      LastNames: {
                        type: TextComponent,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('lastNames'),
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
              text: this.$t('identityNumber'),
              value: 'identityNumber',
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
                      IdentityNumber: {
                        type: TextComponent,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('identityNumber'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('identityNumber').toLowerCase()
                          }),
                          controls: false,
                          showClearIcon: true,
                          customRule: this.idRule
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
              text: this.$t('phoneNumber'),
              value: 'phone',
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
                      Phone: {
                        type: TextComponent,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('phoneNumber'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('phoneNumber').toLowerCase()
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
              text: this.$t('address'),
              value: 'address',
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
                      Address: {
                        type: TextComponent,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('address'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('address').toLowerCase()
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
              text: this.$t('userName'),
              value: 'user',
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
                      User: {
                        type: TextComponent,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('userName'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('userName').toLowerCase()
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
              text: this.$t('productionRoles'),
              value: '',
              align: 'left',
              sortable: false,
              custom: true,
              render: {
                type: ContentButtonColumnComponent,
                props: {
                  content: 'names',
                  button: {
                    isRounded: true,
                    type: '',
                    icon: 'monitor',
                    size: 'is-small',
                    tooltip: {
                      label: this.$t('productionRoles'),
                      position: 'is-top',
                      type: 'is-white'
                    }
                  }
                },
                events: {
                  'button-clicked': this.showOriginalValues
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
                      personType: {
                        type: CheckboxPicker,
                        value: [],
                        default: [],
                        render: (v) => {
                          return !v || v === '' || isNaN(v) ? (v = []) : v
                        },
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          label: this.$t('personType'),
                          options: {
                            isAnnouncer: this.$t('announcer'),
                            isJournalist: this.$t('journalist'),
                            isEmissor: this.$tc('emissor')
                          }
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
              label: this.$t('editPerson'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deletePerson'),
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
        headerIcon: 'account-group',
        form: {
          avatarStr: {
            type: UserAvatar,
            default: '',
            'field-wrapper': { class: 'is-6', style: 'display: inline-grid' },
            'field-input': {
              label: this.$t('avatar'),
              isUserName: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('avatar').toLowerCase()
              }),
              isRequired: false,
              horizontal: false,
              expanded: true
            },
            save: (v) => v || ''
          },
          pictureStr: {
            type: UserAvatar,
            default: '',
            'field-wrapper': { class: 'is-6', style: 'display: inline-grid' },
            'field-input': {
              label: this.$t('picture'),
              isUserName: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('picture').toLowerCase()
              }),
              isRequired: false,
              horizontal: false,
              expanded: true
            },
            save: (v) => v || ''
          },
          names: {
            type: TextComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('personNames'),
              isUserName: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('personNames').toLowerCase()
              })
            }
          },
          lastNames: {
            type: TextComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('lastNames'),
              placeholder: this.$t('lastNamesPlaceholder')
            }
          },
          identityNumber: {
            type: TextComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('identityNumber'),
              controls: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('identityNumber')
              }),
              customRule: this.idRule
            }
          },
          phone: {
            type: TagListComponent,
            default: [],
            render: (v) => (v ? v.split(',') : v),
            save: (v) => v.join(','),
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('phoneNumber'),
              placeholder: this.$t('placeholder', {
                key: this.$t('phoneNumber').toLowerCase()
              }),
              customRule: this.phoneRule
            }
          },
          address: {
            type: TextComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('address'),
              placeholder: this.$t('placeholder', {
                key: this.$t('address').toLowerCase()
              }),
              expanded: true
              // tooltip: {
              //   label:
              //     'Aqui se pone su dirección particular. Asi te tenemos localizado ;)',
              //   position: 'is-left',
              //   icon: 'help-circle-outline'
              // }
            }
          },
          user: {
            type: SelectComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('userName'),
              isRequired: false,
              isUserName: true,
              expanded: true,
              placeholder: this.$t('placeholder', {
                key: this.$t('userName').toLowerCase()
              }),
              optionId: 'userName',
              optionName: 'userName',
              optionItems: []
            }
          },
          personType: {
            type: CheckboxPicker,
            value: [],
            default: [],
            render: (v) => {
              return !v || v === '' || isNaN(v) ? (v = []) : v
            },
            save: (v) => {
              this.personDefs.form.isJournalist.value = false
              this.personDefs.form.isAnnouncer.value = false
              this.personDefs.form.isEmissor.value = false

              if (v.includes('isJournalist'))
                this.personDefs.form.isJournalist.value = true
              if (v.includes('isAnnouncer')) {
                this.personDefs.form.isAnnouncer.value = true
              }
              if (v.includes('isEmissor'))
                this.personDefs.form.isEmissor.value = true
            },
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('personType'),
              options: {
                isAnnouncer: this.$t('announcer'),
                isJournalist: this.$t('journalist'),
                isEmissor: this.$tc('emissor')
              }
            }
          },
          isJournalist: {
            type: null,
            default: false,
            render: (v) => {
              if (v && this.personDefs.form.personType.value) {
                this.personDefs.form.personType.value.push('isJournalist')
              }
            },
            'field-wrapper': { class: 'is-12', style: 'display: none' },
            'field-input': {}
          },
          isEmissor: {
            type: null,
            default: false,
            render: (v) => {
              if (v && this.personDefs.form.personType.value) {
                this.personDefs.form.personType.value.push('isEmissor')
              }
            },
            'field-wrapper': { class: 'is-12', style: 'display: none' },
            'field-input': {}
          },
          isAnnouncer: {
            type: null,
            default: false,
            render: (v) => {
              if (v && this.personDefs.form.personType.value)
                this.personDefs.form.personType.value.push('isAnnouncer')
            },
            'field-wrapper': { class: 'is-12', style: 'display: none' },
            'field-input': {}
          },
          configurationId: {
            type: SelectComponent,
            default: 6,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('readingSpeed'),
              isRequired: false,
              expanded: true,
              placeholder: this.$t('placeholder', {
                key: this.$t('readingSpeed').toLowerCase()
              }),
              optionId: 'id',
              optionName: 'key',
              optionItems: []
            }
          }
        }
      },
      filterForm: {
        PersonFilter: {
          title: this.$t('cardTitle'),
          icon: 'account-group',
          form: {
            Names: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('personNames'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('personNames').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            LastNames: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('lastNames'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('value').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            User: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('userName'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('userName').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        InformFilter: {
          title: this.$t('personInform'),
          icon: 'newspaper-variant-outline',
          form: {
            IdentityNumber: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('identityNumber'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('identityNumber').toLowerCase()
                }),
                controls: false,
                showClearIcon: true,
                customRule: this.idRule
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Phone: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('phoneNumber'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('phoneNumber').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Address: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('address'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('address').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            personType: {
              type: CheckboxPicker,
              value: [],
              default: [],
              render: (v) => {
                return !v || v === '' || isNaN(v) ? (v = []) : v
              },
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('personType'),
                options: {
                  isAnnouncer: this.$t('announcer'),
                  isJournalist: this.$t('journalist'),
                  isEmissor: this.$tc('emissor')
                }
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
        Names: 'names',
        LastNames: 'lastNames',
        User: 'user',
        IdentityNumber: 'identityNumber',
        Phone: 'phone',
        Address: 'address',
        isJournalist: 'isJournalist',
        isEmissor: 'isEmissor',
        isAnnouncer: 'isAnnouncer',
        CreatedBy: 'createdBy',
        CreatedDate: 'createdDate',
        ModifiedBy: 'modifiedBy',
        ModifiedDate: 'modifiedDate'
      },
      showChangePasswordModal: false,
      userId: undefined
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
      return this.filters !== '' ? `/Person?filters=${this.filters}` : `/Person`
    }
  },
  watch: {
    users(newVal) {
      this.personDefs.form.user['field-input'].optionItems = newVal
    },
    readingSpeeds(newVal) {
      newVal.forEach((element) => {
        element.key = this.$t(element.key)
      })
      this.personDefs.form.configurationId['field-input'].optionItems = newVal
    }
  },
  mounted() {
    this.personDefs.form.identityNumber['field-input'].customRule = this.idRule
    this.personDefs.form.phone['field-input'].customRule = this.phoneRule

    this.$watch(
      () => {
        return this.personDefs.form.personType
      },
      (personType) => {
        if (personType.value && personType.value.includes('isAnnouncer')) {
          this.personDefs.form.configurationId['field-wrapper'].style =
            'display: inherit'
          this.personDefs.form.configurationId['field-input'].isRequired = true
        } else {
          this.personDefs.form.configurationId['field-wrapper'].style =
            'display: none'
          this.personDefs.form.configurationId['field-input'].isRequired = false
        }
      },
      { deep: true }
    )
  },
  methods: {
    showOriginalValues(record) {
      const titleForModal = this.$t('productionRoles')
      const originalDataDefs = {
        title: '',
        headerIcon: '',
        headers: [
          {
            text: this.$t('field'),
            value: 'fieldName'
          },
          {
            text: this.$t('value'),
            value: 'fieldValue'
          }
        ],
        records: [
          {
            fieldName: this.$t('announcer'),
            fieldValue: record.isAnnouncer
              ? this.$t('trueText')
              : this.$t('falseText')
          },
          {
            fieldName: this.$t('journalist'),
            fieldValue: record.isJournalist
              ? this.$t('trueText')
              : this.$t('falseText')
          },
          {
            fieldName: this.$tc('emissor'),
            fieldValue: record.isEmissor
              ? this.$t('trueText')
              : this.$t('falseText')
          }
        ]
      }
      if (record.isAnnouncer && record.configurationId) {
        const data = this.readingSpeeds.filter(
          (item) => item.id === record.configurationId
        )
        const obj = {
          fieldName: this.$t('readingSpeed'),
          fieldValue: data.lenght > 0 && data[0].key
        }
        this.originalDataDefs.records.push(obj)
      }

      this.$buefy.modal.open({
        parent: this,
        component: ObfuscateDetailComponent,
        props: {
          title: titleForModal,
          originalDataDefs,
          locale: this.$i18n.locale
        },
        hasModalCard: true,
        canCancel: ['escape', 'x', 'outside'],
        trapFocus: true
      })
    },
    showFilterForm(value) {
      const field = this.personDefs.vtable.headers.find(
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
          filterType: 'persons',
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
          'count-results': (queries) =>
            this.countResults(queries, this.getBasePath),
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

      if (this.queries.Names) {
        if (this.queries.Names.value) {
          str =
            this.filtersConstants.Names +
            this.queries.Names.activeOperator +
            this.queries.Names.value
          array.push(str)
          this.activeFilter(this.filtersConstants.Names, true)
        } else {
          this.activeFilter(this.filtersConstants.Names, false)
        }
      }
      if (this.queries.LastNames) {
        if (this.queries.LastNames.value) {
          str =
            this.filtersConstants.LastNames +
            this.queries.LastNames.activeOperator +
            this.queries.LastNames.value
          array.push(str)
          this.activeFilter(this.filtersConstants.LastNames, true)
        } else {
          this.activeFilter(this.filtersConstants.LastNames, false)
        }
      }
      if (this.queries.User) {
        if (this.queries.User.value) {
          str =
            this.filtersConstants.User +
            this.queries.User.activeOperator +
            this.queries.User.value
          array.push(str)
          this.activeFilter(this.filtersConstants.User, true)
        } else {
          this.activeFilter(this.filtersConstants.User, false)
        }
      }
      if (this.queries.IdentityNumber) {
        if (this.queries.IdentityNumber.value) {
          str =
            this.filtersConstants.IdentityNumber +
            this.queries.IdentityNumber.activeOperator +
            this.queries.IdentityNumber.value
          array.push(str)
          this.activeFilter(this.filtersConstants.IdentityNumber, true)
        } else {
          this.activeFilter(this.filtersConstants.IdentityNumber, false)
        }
      }
      if (this.queries.Phone) {
        if (this.queries.Phone.value) {
          str =
            this.filtersConstants.Phone +
            this.queries.Phone.activeOperator +
            this.queries.Phone.value
          array.push(str)
          this.activeFilter(this.filtersConstants.Phone, true)
        } else {
          this.activeFilter(this.filtersConstants.Phone, false)
        }
      }
      if (this.queries.Address) {
        if (this.queries.Address.value) {
          str =
            this.filtersConstants.Address +
            this.queries.Address.activeOperator +
            this.queries.Address.value
          array.push(str)
          this.activeFilter(this.filtersConstants.Address, true)
        } else {
          this.activeFilter(this.filtersConstants.Address, false)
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
      if (this.filterForm.InformFilter.form.personType.value !== null) {
        if (
          this.filterForm.InformFilter.form.personType.value.includes(
            'isJournalist'
          )
        ) {
          str = this.filtersConstants.isJournalist + '==' + true
          array.push(str)
        }
        if (
          this.filterForm.InformFilter.form.personType.value.includes(
            'isAnnouncer'
          )
        ) {
          str = this.filtersConstants.isAnnouncer + '==' + true
          array.push(str)
        }
        if (
          this.filterForm.InformFilter.form.personType.value.includes(
            'isEmissor'
          )
        ) {
          str = this.filtersConstants.isEmissor + '==' + true
          array.push(str)
        }
      }

      if (this.queries.isAnnouncer && this.queries.isAnnouncer.value) {
        str =
          this.filtersConstants.isAnnouncer +
          this.queries.isAnnouncer.activeOperator +
          this.queries.isAnnouncer.value
        array.push(str)
      }
      if (this.queries.isJournalist && this.queries.isJournalist.value) {
        str =
          this.filtersConstants.isJournalist +
          this.queries.isJournalist.activeOperator +
          this.queries.isJournalist.value
        array.push(str)
      }
      if (this.queries.isEmissor && this.queries.isEmissor.value) {
        str =
          this.filtersConstants.isEmissor +
          this.queries.isEmissor.activeOperator +
          this.queries.isEmissor.value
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
      this.personDefs.vtable.headers.forEach((header) => {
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
    "cardTitle": "Persons",
    "modalTitle": "Person",
    "editModalTitle": "Edit Person",
    "personNames": "Name",
    "lastNames": "Last Name",
    "lastNamesPlaceholder": "Put your last name here...",
    "phoneNumber": "Phone number",
    "email": "Email",
    "userName": "User Name",
    "identityNumber": "ID",
    "address": "Address",
    "announcer": "Announcer",
    "journalist": "Journalist",
    "emissor": "Emissor",
    "numberOfWords": "Number of Words/Minutes",
    "picture": "Picture",
    "avatar": "Avatar",
    "personType": "You are:",
    "field": "Field",
    "value": "Value",
    "productionRoles": "Production Roles",
    "readingSpeed": "Reading Speed",

    "personInform": "Personal Information",
    "editPerson": "Edit Person",
    "deletePerson": "Delete Person"
  },
  "es": {
    "cardTitle": "Personas",
    "modalTitle": "Persona",
    "editModalTitle": "Editar Persona",
    "personNames": "Nombre(s)",
    "lastNames": "Apellidos",
    "lastNamesPlaceholder": "Introduzca sus apellidos...",
    "phoneNumber": "Número teléfono",
    "email": "Correo",
    "userName": "Nombre Usuario",
    "identityNumber": "CI",
    "address": "Dirección",
    "announcer": "Locutor",
    "journalist": "Periodista",
    "emissor": "Emisor",
    "numberOfWords": "Numero de Palabras/Minuto",
    "picture": "Foto",
    "avatar": "Avatar",
    "personType": "Ud es:",
    "field": "Campo",
    "value": "Valor",
    "productionRoles": "Roles de Producción",
    "readingSpeed": "Velocidad de Lectura",

    "personInform": "Información Personal",
    "editPerson": "Editar Persona",
    "deletePerson": "Eliminar Persona"
  }
}
</i18n>
