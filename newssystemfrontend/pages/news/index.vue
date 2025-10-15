<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="infotape"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        :modal-width="700"
        v-bind="infotapeDefs"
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
              :rounded="infotapeDefs.vbuttons.roundedButtons"
              :outlined="infotapeDefs.vbuttons.outlinedButtons"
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
  LargeTextColumnComponent,
  TextEditor,
  RadioPicker,
  DateColumnComponent,
  ContentButtonColumnComponent,
  MediaVisualizerColumnComponent,
  AdvancedFilterComponent,
  FullDateTimePickerComponent,
  GenericFiltersMixin,
  ObfuscateDetailComponent
} from 'premium-tesh-ui-lib'
import UppyFileUploader from '@/components/UppyFileUploader'

const defAudioPic =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHZWdCa_RgqxNEyL8g3ouP6h0IITsGkzEXyLYBJhl_1TqulH2N8h0WUPtok4aYHiuOkio&usqp=CAU'

export default {
  name: 'News',
  mixins: [GenericFiltersMixin],
  data() {
    return {
      infotapeDefs: {
        vtable: {
          headers: [
            {
              text: this.$t('sourceLabel'),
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
                          label: this.$t('sourceLabel'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('sourceLabel').toLowerCase()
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
                    form: {
                      Text: {
                        type: TextComponent,
                        'field-wrapper': { class: 'is-12' },
                        'field-input': {
                          isRequired: false,
                          label: this.$t('text'),
                          placeholder: this.$t('placeholder', {
                            key: this.$t('text').toLowerCase()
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
              text: this.$tc('audio', 2),
              value: '',
              align: 'left',
              sortable: false,
              custom: true,
              render: {
                type: ContentButtonColumnComponent,
                props: {
                  content: 'count',
                  button: {
                    isRounded: true,
                    type: '',
                    icon: 'monitor',
                    size: 'is-small',
                    tooltip: {
                      label: this.$t('view', { element: 'multimedia' }),
                      position: 'is-top',
                      type: 'is-white'
                    }
                  }
                },
                rendervalue: (row) => {
                  row.count = this.countMediasOfType(row.medias, 2)
                  return row
                },
                events: {
                  'button-clicked': (row) =>
                    this.showOriginalValues(row, 'audio/*')
                }
              },
              filter: {
                useFilter: false
              }
            },
            {
              text: this.$tc('video', 2),
              value: '',
              align: 'left',
              sortable: false,
              custom: true,
              render: {
                type: ContentButtonColumnComponent,
                props: {
                  content: 'count',
                  button: {
                    isRounded: true,
                    type: '',
                    icon: 'monitor',
                    size: 'is-small',
                    tooltip: {
                      label: this.$t('view', { element: 'multimedia' }),
                      position: 'is-top',
                      type: 'is-white'
                    }
                  }
                },
                rendervalue: (row) => {
                  row.count = this.countMediasOfType(row.medias, 1)
                  return row
                },
                events: {
                  'button-clicked': (row) =>
                    this.showOriginalValues(row, 'application/x-mpegurl')
                }
              },
              filter: {
                useFilter: false
              }
            },
            {
              text: this.$tc('image', 2),
              value: '',
              align: 'left',
              sortable: false,
              custom: true,
              render: {
                type: ContentButtonColumnComponent,
                props: {
                  content: 'count',
                  button: {
                    isRounded: true,
                    type: '',
                    icon: 'monitor',
                    size: 'is-small',
                    tooltip: {
                      label: this.$t('view', { element: 'multimedia' }),
                      position: 'is-top',
                      type: 'is-white'
                    }
                  }
                },
                rendervalue: (row) => {
                  row.count = this.countMediasOfType(row.medias, 3)
                  return row
                },
                events: {
                  'button-clicked': (row) =>
                    this.showOriginalValues(row, 'image/*')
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
        vicon: {
          roundedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          edit: {
            show: true,
            name: 'pencil',
            type: 'is-primary',
            tooltip: {
              label: this.$t('editNews'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteNews'),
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
        headerIcon: 'newspaper-variant-outline',
        form: {
          newsSource: {
            type: TextComponent,
            value: 'newsSource',
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('sourceLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('sourceLabel').toLowerCase()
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
              return v ? v.plainText : v
            }
          },
          hasMedia: {
            type: RadioPicker,
            default: 'null',
            value: null,
            'field-wrapper': { class: 'is-12', style: 'display: none' },
            'field-input': {
              label: 'Multimedia',
              options: { true: this.$t('trueText'), null: this.$t('falseText') }
            }
          },
          medias: {
            type: UppyFileUploader,
            value: null,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: false,
              label: this.$t('medias'),
              allowedFileTypes: ['audio/*', 'image/*', 'video/*'],
              tusEndpoint: 'files',
              uppyDashboardHeight: 350,
              uppyDashboardWidth: 720,
              maxNumberOfFiles: null,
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
              }
            },
            events: {
              'upload-complete': this.getUppyFiles
            },
            save: (v) => {
              return v || []
            }
          }
        }
      },
      filterForm: {
        NewsFilter: {
          title: this.$t('cardTitle'),
          icon: 'newspaper-variant-outline',
          form: {
            NewsSource: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('sourceLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('sourceLabel').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Text: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('text'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('text').toLowerCase()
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
        NewsSource: 'newsSource',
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
      return this.filters !== '' ? `/News?filters=${this.filters}` : `/News`
    }
  },
  watch: {
    'infotapeDefs.form.hasMedia.value'(newVal) {
      if (newVal && newVal !== 'null') {
        this.infotapeDefs.form.medias['field-wrapper'].style = 'display: inline'
      } else
        this.infotapeDefs.form.medias['field-wrapper'].style = 'display: none'
    }
  },
  methods: {
    showFilterForm(value) {
      const field = this.infotapeDefs.vtable.headers.find(
        (el) => el.value === value
      )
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
    countMediasOfType(medias, type) {
      let result = 0
      if (medias && medias.length) {
        const list = medias.filter((media) => media.mediaType === type)
        result = list.length
      }
      return result
    },
    getUppyFiles(files) {
      const res = []
      files.successful.forEach((element) => {
        const type = element.type.includes('video')
          ? 1
          : element.type.includes('audio')
          ? 2
          : 3
        const path = `files/${
          type === 1 ? 'videos/' : type === 2 ? 'audios/' : 'images/'
        }`
        const f = {
          // id: this.getFileId(element.uploadURL),
          name: element.meta.name || element.name,
          path: element.uploadURL.replace('files/', path),
          thumbnail: type === 2 ? defAudioPic : null,
          mediaType: type
        }
        res.push(f)
      })
      if (
        this.infotapeDefs.form.medias.value &&
        this.infotapeDefs.form.medias.value.length
      )
        this.infotapeDefs.form.medias.value.concat(res)
      else this.infotapeDefs.form.medias.value = res
    },
    getFileId(url) {
      const str = url.split('/')
      return str && str.length > 1 ? str[1] : null
    },
    showOriginalValues(record, mimeType) {
      const titleForModal = 'Multimedia'
      const originalDataDefs = {
        title: '',
        headerIcon: '',
        headers: [
          {
            text: this.$t('nameLabel'),
            value: 'name'
          },
          {
            text: this.$t('elementType'),
            value: 'mediaType',
            rendervalue: (v) => {
              return v === 1
                ? this.$tc('video')
                : v === 2
                ? this.$tc('audio')
                : this.$tc('image')
            }
          },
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
                mediaMimeType: mimeType,
                locale: this.$i18n.locale
              },
              rendervalue: (v) => {
                return v ? { media: v.path, preview: v.thumbnail } : ''
              }
            }
          }
        ],
        records: record.medias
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
    activeFilter(value, active) {
      this.infotapeDefs.vtable.headers.forEach((header) => {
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
    "cardTitle": "News",
    "sourceLabel": "New Source",
    "titleLabel": "Title",
    "nameLabel": "Name",
    "modalTitle": "News",
    "editModalTitle": "Edit News",
    "headerElement": "Header",
    "description": "Description",
    "editNews": "Edit New",
    "deleteNews": "Delete New"
  },
  "es": {
    "cardTitle": "Noticias",
    "sourceLabel": "Fuente de la noticia",
    "titleLabel": "Título",
    "nameLabel": "Nombre",
    "modalTitle": "Noticias",
    "editModalTitle": "Editar Noticias",
    "headerElement": "Título",
    "description": "Descripción",
    "editNews": "Editar Noticia",
    "deleteNews": "Eliminar Noticia"
  }
}
</i18n>
