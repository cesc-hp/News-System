import {
  TextComponent,
  TimeComponent,
  TextEditor,
  DynamicForm,
  LargeTextColumnComponent,
  DateColumnComponent,
  SelectComponent,
  UnitSelectorNumberComponent,
  InputMediaVisualizer,
  MediaVisualizerColumnComponent,
  FullDateTimePickerComponent
} from 'premium-tesh-ui-lib'
import UltraFileUploader from '@/components/UltraFileUploader'
import dayjs from '~/node_modules/dayjs'
const duration = require('dayjs/plugin/duration')
dayjs.extend(duration)
require('dayjs/locale/es')
const defAudioPic =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHZWdCa_RgqxNEyL8g3ouP6h0IITsGkzEXyLYBJhl_1TqulH2N8h0WUPtok4aYHiuOkio&usqp=CAU'
export default {
  data() {
    return {
      filtersDefs: {
        title: this.$t('routeLabel'),
        form: {
          MediaInfo: {
            title: this.$t('mediaInfo'),
            icon: 'cellphone-information',
            form: {
              Name: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('nameLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              },
              MediaType: {
                type: SelectComponent,
                default: '',
                value: null,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('mediaType'),
                  expanded: true,
                  optionId: 'id',
                  optionName: 'name',
                  optionItems: this.$store.state.elementTypes,
                  disabled: true
                }
              },
              Description: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('descriptionLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              },
              Category: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('categoryLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              }
            }
          },
          MediaProps: {
            title: this.$t('mediaProps'),
            icon: 'format-list-checkbox',
            form: {
              Extension: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('extension'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              },
              Size: {
                type: UnitSelectorNumberComponent,
                default: 0,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('size'),
                  expanded: true,
                  showClearIcon: true,
                  units: ['KB', 'MB', 'GB'],
                  baseUnit: 'B',
                  converter: 'digital',
                  unit: 'KB',
                  min: 0
                },
                events: {
                  'unit-change': (val) =>
                    (this.filtersDefs.form.MediaProps.form.Size[
                      'field-input'
                    ].unit = val)
                },
                operators: ['==', '<', '>'],
                activeOperator: '=='
              },
              Duration: {
                type: TimeComponent,
                default: '',
                'field-wrapper': { class: 'is-12', style: 'display: none;' },
                'field-input': {
                  label: this.$t('durationLabel'),
                  placeholder: this.$t('placeholder', {
                    key: this.$t('durationLabel').toLowerCase()
                  }),
                  isRequired: false,
                  showClearButton: true,
                  position: 'is-top-right'
                },
                save: (v) => {
                  return v
                    ? v.getHours() * 3600000 +
                        v.getMinutes() * 60000 +
                        v.getSeconds() * 1000 +
                        0
                    : null
                }
              }
            }
          }
        }
      },
      VideoHeaders: [
        {
          text: this.$t('nameLabel'),
          value: 'name',
          align: 'left',
          sortable: true,
          render: {
            type: LargeTextColumnComponent,
            props: {
              showDisplayButton: true,
              showCopyButton: false,
              content: this.$t('nameLabel'),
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
          text: this.$t('preview'),
          value: 'routeForVisualize',
          align: 'left',
          sortable: false,
          custom: true,
          render: {
            type: MediaVisualizerColumnComponent,
            props: {
              showDisplayButton: true,
              mediaMimeType: 'application/x-mpegurl',
              locale: this.$i18n.locale
            },
            rendervalue: (v) => {
              return v
                ? { media: v.routeForVisualize, preview: v.thumbnail }
                : ''
            }
          },
          filter: {
            useFilter: false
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
          text: this.$t('resolutionLabel'),
          value: 'resolution',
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
                  Resolution: {
                    type: TextComponent,
                    'field-wrapper': { class: 'is-12' },
                    'field-input': {
                      isRequired: false,
                      label: this.$t('resolutionLabel'),
                      placeholder: this.$t('placeholder', {
                        key: this.$t('resolutionLabel').toLowerCase()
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
          text: this.$t('aspectRatio'),
          value: 'ratio',
          align: 'left',
          sortable: true,
          filter: {
            useFilter: false
          }
        },
        {
          text: this.$t('closeUpLabel'),
          value: 'closeUp',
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
                  CloseUp: {
                    type: TextComponent,
                    'field-wrapper': { class: 'is-12' },
                    'field-input': {
                      isRequired: false,
                      label: this.$t('closeUpLabel'),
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
          text: this.$t('startLabel'),
          value: 'startBy',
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
                  StartBy: {
                    type: TextComponent,
                    'field-wrapper': { class: 'is-12' },
                    'field-input': {
                      isRequired: false,
                      label: this.$t('startLabel'),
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
          text: this.$t('endLabel'),
          value: 'endsIn',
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
                  EndsIn: {
                    type: TextComponent,
                    'field-wrapper': { class: 'is-12' },
                    'field-input': {
                      isRequired: false,
                      label: this.$t('endLabel'),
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
          text: this.$t('backgroundLabel'),
          value: 'background',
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
                  Background: {
                    type: TextComponent,
                    'field-wrapper': { class: 'is-12' },
                    'field-input': {
                      isRequired: false,
                      label: this.$t('backgroundLabel'),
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
      ],
      ImageHeaders: [
        {
          text: this.$t('nameLabel'),
          value: 'name',
          align: 'left',
          sortable: true,
          render: {
            type: LargeTextColumnComponent,
            props: {
              showDisplayButton: true,
              showCopyButton: false,
              content: this.$t('nameLabel'),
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
          text: this.$t('preview'),
          value: 'routeForVisualize',
          align: 'left',
          sortable: false,
          render: {
            type: MediaVisualizerColumnComponent,
            props: {
              mediaMimeType: 'image/*',
              locale: this.$i18n.locale
            }
          },
          filter: {
            useFilter: false
          }
        },
        {
          text: this.$t('resolutionLabel'),
          value: 'resolution',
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
                  Resolution: {
                    type: TextComponent,
                    'field-wrapper': { class: 'is-12' },
                    'field-input': {
                      isRequired: false,
                      label: this.$t('resolutionLabel'),
                      placeholder: this.$t('placeholder', {
                        key: this.$t('resolutionLabel').toLowerCase()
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
          text: this.$t('aspectRatio'),
          value: 'ratio',
          align: 'left',
          sortable: true,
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
      ],
      MediaInfoHeaders: [
        {
          text: this.$t('preview'),
          value: '',
          align: 'left',
          sortable: false,
          custom: true,
          render: {
            type: MediaVisualizerColumnComponent,
            props: {
              showDisplayButton: true,
              mediaMimeType: 'application/x-mpegurl',
              locale: this.$i18n.locale
            },
            rendervalue: (v) => {
              return v ? { media: v.displayPath, preview: v.thumbnail } : ''
            }
          }
        },
        {
          text: this.$t('nameLabel'),
          value: 'name',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('mediaType'),
          value: 'mediaType',
          align: 'left',
          sortable: true,
          custom: true,
          rendervalue: (v) => {
            let type = this.$tc('video')
            if (v === 2) type = this.$tc('audio')
            if (v === 3) type = this.$tc('image')
            return v ? type : '---'
          }
        },
        {
          text: this.$t('extension'),
          value: 'extension',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('size') + '(KB)',
          value: 'size',
          align: 'left',
          sortable: true,
          custom: true,
          rendervalue: (v) => {
            return v > 0 ? v / 1024 : v
          }
        },
        {
          text: this.$t('durationLabel') + '(ms)',
          value: 'duration',
          align: 'left',
          sortable: true,
          custom: true,
          rendervalue: (value) => {
            return value
          }
        },
        {
          text: this.$t('routeLabel'),
          value: 'path',
          align: 'left',
          sortable: true,
          render: {
            type: LargeTextColumnComponent,
            props: {
              showDisplayButton: true,
              content: this.$t('routeLabel'),
              locale: this.$i18n.locale
            }
          }
        },
        {
          text: this.$t('categoryLabel'),
          value: 'category',
          align: 'left',
          sortable: true,
          custom: true,
          rendervalue: (value) => {
            return value || '---'
          }
        },
        {
          text: this.$t('descriptionLabel'),
          value: 'description',
          align: 'left',
          sortable: true,
          render: {
            type: LargeTextColumnComponent,
            props: {
              showDisplayButton: true,
              content: this.$t('descriptionLabel'),
              locale: this.$i18n.locale
            },
            rendervalue: (value) => {
              return value || '---'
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
          }
        }
      ],
      AudioForm: {
        id: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        },
        elementType: {
          type: null,
          default: 2,
          'field-wrapper': { style: 'display:none' },
          'field-input': {},
          save: () => {
            return 2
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
        route: {
          type: UltraFileUploader,
          default: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            label: this.$t('routeLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('routeLabel').toLowerCase()
            }),
            showClearIcon: false,
            optionId: 'id',
            optionName: 'path',
            dataUrl: '/MediaInfo',
            allowedFileTypes: ['audio/*', 'image/*'],
            tusEndpoint: 'files',
            awaitMediaTries: 120,
            mediaProgressInfo: {},
            maxNumberOfFiles: 2,
            filterModalWidth: 650,
            filtersDefs: this.filtersDefs,
            filterResultsDefs: {
              title: this.$tc('audio'),
              headerIcon: 'music',
              vtable: {
                headers: []
              }
            },
            metaFieldsForm: {
              name: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('nameLabel'),
                  placeholder: this.$t('placeholder', {
                    key: this.$t('nameLabel').toLowerCase()
                  }),
                  showClearIcon: true
                }
              },
              description: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('descriptionLabel'),
                  placeholder: this.$t('placeholder', {
                    key: this.$t('descriptionLabel').toLowerCase()
                  }),
                  showClearIcon: true
                }
              },
              category: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('categoryLabel'),
                  placeholder: this.$t('placeholder', {
                    key: this.$t('categoryLabel').toLowerCase()
                  }),
                  showClearIcon: true
                }
              }
            },
            uppyPlaceholder: this.$t('uppyAllow', {
              principal: 'audio/*',
              other: 'image/*'
            }),
            uppyBeforeFileAdded: (current, files) => {
              return this.checkBeforeUppyAdd(current, files, 'audio')
            },
            uppyBeforeFilesUpload: (files) => {
              return this.checkBeforeUppyUpload(files, 'audio')
            }
          },
          events: {
            'clear-form': this.onFormClose
          },
          save: (v) => {
            return v ? v.path || v.route || v : ''
          },
          value: null
        },
        routeForVisualize: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        },
        duration: {
          type: TimeComponent,
          default: 0,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('durationLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('durationLabel').toLowerCase()
            }),
            showClearButton: true
          },
          save: (v) => {
            return typeof v !== 'number'
              ? v.getHours() * 3600000 +
                  v.getMinutes() * 60000 +
                  v.getSeconds() * 1000 +
                  0
              : v
          },
          value: null,
          readonly: true
        },
        startBy: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('startLabel'),
            placeholder: this.$t('startLabel').toLowerCase() + '...'
          }
        },
        endsIn: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('endLabel'),
            placeholder: this.$t('endLabel').toLowerCase() + '...'
          }
        },
        thumbnail: {
          type: null,
          default: defAudioPic,
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        },
        preview: {
          type: InputMediaVisualizer,
          default: null,
          value: null,
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('preview'),
            mediaMimeType: 'audio/ogg',
            showExpandIcon: false
          },
          render: (v) => {
            return v ? `${v}` : null
          }
        }
      },
      ImageForm: {
        id: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        },
        elementType: {
          type: null,
          default: 3,
          'field-wrapper': { style: 'display:none' },
          'field-input': {},
          save: () => {
            return 3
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
        route: {
          type: UltraFileUploader,
          default: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            label: this.$t('routeLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('routeLabel').toLowerCase()
            }),
            showClearIcon: false,
            optionId: 'id',
            optionName: 'path',
            dataUrl: '/MediaInfo',
            allowedFileTypes: ['image/*'],
            tusEndpoint: 'files',
            awaitMediaTries: 120,
            mediaProgressInfo: {},
            filterModalWidth: 650,
            filtersDefs: {},
            filterResultsDefs: {
              title: this.$tc('image'),
              headerIcon: 'image',
              vtable: {
                headers: []
              }
            },
            metaFieldsForm: {
              Name: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('nameLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              },
              Description: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('descriptionLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              },
              Category: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('categoryLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              }
            }
          },
          events: {
            'clear-form': this.onFormClose
          },
          save: (v) => {
            return v ? v.path || v.route || v : ''
          },
          value: null
        },
        routeForVisualize: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        },
        resolution: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('resolutionLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('resolutionLabel').toLowerCase()
            })
          },
          readonly: true
        },
        ratio: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('aspectRatio'),
            placeholder: this.$t('placeholder', {
              key: this.$t('aspectRatio').toLowerCase()
            })
          },
          readonly: true
        },
        thumbnail: {
          type: InputMediaVisualizer,
          default: null,
          value: null,
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('preview'),
            mediaMimeType: 'image/*',
            showExpandIcon: true
          },
          render: (v) => {
            return v ? `${v}` : null
          }
        }
      },
      TextForm: {
        id: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        },
        elementType: {
          type: null,
          default: 4,
          'field-wrapper': { style: 'display:none' },
          'field-input': {},
          save: () => {
            return 4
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
        text: {
          type: TextEditor,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('text'),
            placeholder: this.$t('placeholder', {
              key: this.$t('text').toLowerCase()
            }),
            plainText: true,
            countWords: true
          },
          save: (v) => {
            this.TextForm.rawText.value = v.html
            this.TextForm.textCount.value = v.wordsCount
            return v ? v.plainText : v
          }
        },
        rawText: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        },
        textCount: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        }
      },
      VideoForm: {
        id: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        },
        elementType: {
          type: null,
          default: 1,
          'field-wrapper': { style: 'display:none' },
          'field-input': {},
          save: () => {
            return 1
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
        thumbnail: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        },
        route: {
          type: UltraFileUploader,
          default: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            label: this.$t('routeLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('routeLabel').toLowerCase()
            }),
            showClearIcon: false,
            optionId: 'id',
            optionName: 'path',
            dataUrl: '/MediaInfo',
            tusEndpoint: 'files',
            allowedFileTypes: ['video/*', 'image/*'],
            awaitMediaTries: 120,
            mediaProgressInfo: {},
            filterModalWidth: 650,
            filtersDefs: this.filtersDefs,
            filterResultsDefs: {
              title: this.$tc('video'),
              headerIcon: 'video',
              vtable: {
                headers: []
              }
            },
            uppyPlaceholder: this.$t('uppyAllow', {
              principal: 'video/*',
              other: 'image/*'
            }),
            uppyBeforeFileAdded: (current, files) => {
              return this.checkBeforeUppyAdd(current, files, 'video')
            },
            uppyBeforeFilesUpload: (files) => {
              return this.checkBeforeUppyUpload(files, 'video')
            }
          },
          events: {
            'clear-form': this.onFormClose
          },
          save: (v) => {
            return v ? v.path || v.route || v : ''
          },
          value: null
        },
        routeForVisualize: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display:none' },
          'field-input': {}
        },
        duration: {
          type: TimeComponent,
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
            return typeof v !== 'number'
              ? v.getHours() * 3600000 +
                  v.getMinutes() * 60000 +
                  v.getSeconds() * 1000 +
                  0
              : v
          },
          value: null,
          readonly: true
        },
        resolution: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('resolutionLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('resolutionLabel').toLowerCase()
            })
          },
          readonly: true
        },
        ratio: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('aspectRatio'),
            placeholder: this.$t('placeholder', {
              key: this.$t('aspectRatio').toLowerCase()
            })
          },
          readonly: true
        },
        startBy: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('startLabel'),
            placeholder: this.$t('startLabel').toLowerCase() + '...'
          }
        },
        endsIn: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('endLabel'),
            placeholder: this.$t('endLabel').toLowerCase() + '...'
          }
        },
        closeUp: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('closeUpLabel'),
            placeholder: this.$t('closeUpLabel').toLowerCase() + '...'
          }
        },
        background: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('backgroundLabel'),
            placeholder: this.$t('backgroundLabel').toLowerCase() + '...'
          }
        },
        preview: {
          type: InputMediaVisualizer,
          default: null,
          value: null,
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('preview'),
            mediaMimeType: 'application/x-mpegurl',
            showExpandIcon: true
          },
          render: (v) => {
            return v ? `${v}` : null
          }
        }
      },
      menuOptions: [
        {
          id: 1,
          icon: 'video',
          name: this.$t('add', {
            element: this.$tc('video')
          }),
          form: 'VideoForm',
          url: '/VideoElement'
        },
        {
          id: 2,
          icon: 'music',
          name: this.$t('add', {
            element: this.$tc('audio')
          }),
          form: 'AudioForm',
          url: '/AudioElement'
        },
        {
          id: 3,
          icon: 'image',
          name: this.$t('add', {
            element: this.$tc('image')
          }),
          form: 'ImageForm',
          url: '/ImagenElement'
        },
        {
          id: 4,
          icon: 'text-box',
          name: this.$t('add', {
            element: this.$t('text')
          }),
          form: 'TextForm',
          url: '/TextElemet'
        }
      ],
      VisualizationForm: {
        routeForVisualize: {
          type: InputMediaVisualizer,
          default: null,
          value: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('preview'),
            mediaMimeType: 'application/x-mpegurl',
            showExpandIcon: true
          },
          render: (v) => {
            return v ? `${v}` : null
          }
        },
        elementData: {
          type: null,
          value: null,
          render: (v) => {
            if (v) this.VisualizationForm.routeForVisualize.value = v
          }
        }
      },
      simpleElTypes: [],
      elementTypes: [],
      elementInCtx: null
    }
  },
  created() {
    dayjs.locale(this.$i18n.locale)
    this.VideoForm.route['field-input'].filterResultsDefs.vtable.headers =
      this.MediaInfoHeaders
    this.ImageForm.route['field-input'].filterResultsDefs.vtable.headers =
      this.MediaInfoHeaders
    this.AudioForm.route['field-input'].filterResultsDefs.vtable.headers =
      this.MediaInfoHeaders
    this.ImageForm.route['field-input'].filtersDefs = { ...this.filtersDefs }
    this.VideoForm.route['field-input'].filtersDefs = { ...this.filtersDefs }
    this.AudioForm.route['field-input'].filtersDefs = { ...this.filtersDefs }
  },
  mounted() {
    // Update media progres info for current UltraFileUploader
    // MediaProgresInfo object must be like: { fileId: "", status: 0/1, progress: {} }
    this.$watch(
      () => {
        return this.$store.state.mediaProgressInfo
      },
      (newVal) => {
        this.ImageForm.route['field-input'].mediaProgressInfo = newVal
        this.VideoForm.route['field-input'].mediaProgressInfo = newVal
        this.AudioForm.route['field-input'].mediaProgressInfo = newVal
      }
    )
  },
  methods: {
    addNewElement(option, data = null, callback = null) {
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this[option.form],
          cardTitle: this.$tc('newsElements'),
          cardSubtitle: option.name,
          submitUrl: option.url,
          editionMode: false,
          isInModal: true,
          locale: this.$i18n.locale
        },
        events: {
          'form-saved': (element) => {
            if (data) {
              delete data.id
              Object.assign(element, data)
              if (element.duration)
                element.end = dayjs(element.start)
                  .add(element.duration, 'milliseconds')
                  .toString()
            }
            this.onFormSave(element, callback)
          },
          'form-close': this.onFormClose
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    loadSimpleElTypes() {
      this.$axios
        .get(this.simpleElementsTypesUrl)
        .then((response) => {
          this.simpleElTypes = response.data
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: `Error: ${error.message}`,
            type: 'is-danger'
          })
        })
    },
    loadElementTypes() {
      if (this.$store.state.elementTypes)
        this.elementTypes = this.$store.state.elementTypes
      else
        this.$axios
          .get(this.elementTypesUrl)
          .then((response) => {
            this.elementTypes = response.data
            this.$store.commit('updateElementTypes', response.data)
          })
          .catch((error) => {
            this.$buefy.toast.open({
              message: `Error: ${error.message}`,
              type: 'is-danger'
            })
          })
    },
    showMediaConvertionSnack() {
      this.$watch(
        () => {
          return this.$store.state.mediaConvertionInfo
        },
        (newVal) => {
          if (newVal) {
            if (newVal.status) {
              this.$buefy.snackbar.open({
                message: this.$t('mediaConvertionProgress', {
                  name: newVal.name,
                  progress: newVal.resume
                }),
                type: 'is-info',
                position: 'is-bottom-right',
                indefinite: false,
                duration: 1000
              })
            } else {
              this.$buefy.snackbar.open({
                message: this.$t('mediaConvertionSuccess', {
                  name: newVal.name
                }),
                type: 'is-success',
                position: 'is-bottom-right',
                indefinite: false,
                duration: 5000
              })
            }
          }
        }
      )
    },
    checkBeforeUppyAdd(current, files, type) {
      let allowAdd = false
      let count = 0
      if (files && typeof files === 'object')
        if (Object.keys(files).length === 0) allowAdd = true
        else {
          Object.keys(files).forEach((element) => {
            const t = files[element].type
            if (t && t.includes(type)) {
              if (current && current.type)
                allowAdd = !current.type.includes(type)
              count++
            }
          })
          allowAdd = count === 0 ? current.type.includes(type) : allowAdd
        }
      return allowAdd
    },
    checkBeforeUppyUpload(files, type) {
      let count = 0
      if (files && typeof files === 'object')
        Object.keys(files).forEach((element) => {
          const t = files[element].type
          if (t && t.includes(type)) {
            count++
          }
        })

      return count > 0
    },
    ctxActionOnInfElement(item, option) {
      if (item.elementType) {
        const mimeType =
          item.elementType === 1
            ? 'application/x-mpegurl'
            : item.elementType === 2
            ? 'audio/ogg'
            : item.elementType === 3
            ? 'image/*'
            : null

        if (mimeType) {
          this.VisualizationForm.routeForVisualize[
            'field-input'
          ].mediaMimeType = mimeType
        }
        this.loadInfElementData(item)
          .then((result) => {
            console.log(result)
            this.loadInfElFormData(option.form, result || this.elementInCtx)
            this.$buefy.modal.open({
              parent: this,
              component: DynamicForm,
              props: {
                form: this[option.form],
                cardTitle: this.$tc('newsElements'),
                cardSubtitle: this.$t(option.mode, { element: null }),
                editionMode: option.mode === 'edit',
                isInModal: true,
                locale: this.$i18n.locale,
                readonlyMode: option.readonlyMode || false,
                preventSubmit: option.readonlyMode || false,
                submitUrl: option.url || '',
                vbtn: {
                  save: {
                    icon: 'content-save',
                    label: this.$t('saveButton'),
                    show: option.mode === 'edit'
                  }
                }
              },
              hasModalCard: true,
              trapFocus: true,
              canCancel: ['escape', 'x']
            })
          })
          .catch((error) => {
            // eslint-disable-next-line no-console
            console.log(error)
            this.elementInCtx = null
            this.$buefy.toast.open({
              message: this.$t('genericError'),
              type: 'is-danger'
            })
          })
      }
    },
    loadInfElFormData(formName, data) {
      Object.keys(this[formName]).forEach((key) => {
        this[formName][key].value = data[key] || null
      })
    },
    optionClicked(option, item) {
      this.toolsOpen = false
      if (option.id < 5) this.addNewElement(option)
      else if (item) {
        const optionInfo = { ...this.getDataFromType(item) }
        optionInfo.mode = option.id
        if (optionInfo.mode === 'view') {
          // Visualize medias of given type
          if (item.elementType < 4) {
            optionInfo.readonlyMode = false
            optionInfo.form = 'VisualizationForm'
            // this.ctxActionOnInfElement(item, optionInfo)
          } else optionInfo.readonlyMode = true
        } else if (optionInfo.mode === 'edit') {
          optionInfo.readonlyMode = false
          // this.ctxActionOnInfElement(item, optionInfo)
        }
        this.ctxActionOnInfElement(item, optionInfo)
      }
    }
  },
  computed: {
    simpleElementsTypesUrl() {
      return `/NewsElementType/ForComplexTemplate`
    },
    simpleElementsTypes() {
      return this.simpleElTypes
    },
    elementTypesUrl() {
      return '/NewsElementType/GetAllAndComplex'
    },
    itemCtxOptions() {
      const options = [
        {
          id: 'view',
          icon: 'eye',
          name: this.$t('view', {
            element: null
          })
        },
        {
          id: 'edit',
          icon: 'pencil',
          name: this.$t('edit', {
            element: null
          })
        }
      ]
      return this.menuOptions.concat(options)
    }
  },
  watch: {
    'ImageForm.route.value'(newVal) {
      if (newVal && typeof newVal === 'object') {
        this.ImageForm.name.value = newVal.name
        this.ImageForm.resolution.value =
          newVal.resolution || `${newVal.width} x ${newVal.height}`
        this.ImageForm.ratio.value = newVal.ratio || newVal.acpectRatio
        this.ImageForm.thumbnail.value = newVal.thumbnail || null
        if (!newVal.byUppy) {
          this.ImageForm.thumbnail['field-wrapper'].style = ''
          this.ImageForm.routeForVisualize.value =
            newVal.displayPath || newVal.routeForVisualize
        }
      } else
        this.ImageForm.routeForVisualize['field-wrapper'].style =
          'display: none'
    },
    'VideoForm.route.value'(newVal) {
      if (newVal && typeof newVal === 'object') {
        this.VideoForm.name.value = newVal.name
        this.VideoForm.resolution.value =
          newVal.resolution || `${newVal.width} x ${newVal.height}`
        this.VideoForm.ratio.value = newVal.ratio || newVal.acpectRatio
        this.VideoForm.duration.value = newVal.duration
        this.VideoForm.routeForVisualize.value =
          newVal.displayPath || newVal.routeForVisualize
        this.VideoForm.thumbnail.value = newVal.thumbnail || null
        if (!newVal.byUppy) {
          this.VideoForm.preview['field-wrapper'].style = ''
          this.VideoForm.preview.value =
            newVal.displayPath || newVal.routeForVisualize
        }
      } else this.VideoForm.preview['field-wrapper'].style = 'display: none'
    },
    'AudioForm.route.value'(newVal) {
      if (newVal && typeof newVal === 'object') {
        this.AudioForm.name.value = newVal.name
        this.AudioForm.duration.value = newVal.duration
        this.AudioForm.routeForVisualize.value =
          newVal.displayPath || newVal.routeForVisualize
        if (newVal.thumbnail) this.AudioForm.thumbnail.value = newVal.thumbnail
        if (!newVal.byUppy) {
          this.AudioForm.preview['field-wrapper'].style = ''
          this.AudioForm.preview.value =
            newVal.displayPath || newVal.routeForVisualize
        }
      } else this.AudioForm.preview['field-wrapper'].style = 'display: none'
    }
  }
}
