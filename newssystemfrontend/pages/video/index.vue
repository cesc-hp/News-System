<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="infotape"
        :data-url="getBasePath"
        :locale="$i18n.locale"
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
  FullDateTimePickerComponent,
  AdvancedFilterComponent,
  TimeComponent,
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'
import newsElementsMixin from '@/mixins/newsElementsMixin'
import dayjs from '~/node_modules/dayjs'
const duration = require('dayjs/plugin/duration')
dayjs.extend(duration)
require('dayjs/locale/es')

export default {
  name: 'Video',
  mixins: [newsElementsMixin, GenericFiltersMixin],
  data() {
    return {
      infotapeDefs: {
        vtable: {
          headers: []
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
              label: this.$t('editVideo'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteVideo'),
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
        headerIcon: 'video',
        form: {}
      },
      filterForm: {
        VideoFilter: {
          title: this.$t('cardTitle'),
          icon: 'video',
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
            Route: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('routeLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('routeLabel').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            RouteForView: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('routeForVisuaLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('routeForVisuaLabel').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        PropertisFilter: {
          title: this.$t('properties'),
          icon: 'newspaper-variant-outline',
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
            },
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
            },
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
            },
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
            },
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
            },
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
        Route: 'route',
        RouteForView: 'route',
        Duration: 'duration',
        Resolution: 'resolution',
        CloseUp: 'closeUp',
        StartBy: 'startBy',
        EndsIn: 'endsIn',
        Background: 'background',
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
        ? `/VideoElement?filters=${this.filters}`
        : `/VideoElement`
    }
  },
  created() {
    dayjs.locale(this.$i18n.locale)
    this.filtersDefs.form.MediaInfo.form.MediaType.value = 1
    this.infotapeDefs.vtable.headers = this.VideoHeaders
    this.infotapeDefs.form = this.VideoForm
  },
  mounted() {
    this.showMediaConvertionSnack()
  },
  methods: {
    showFilterForm(value) {
      const field = this.infotapeDefs.vtable.headers.find(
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
          filterType: 'video',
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
      dateQueries.CreatedDate = { ...this.queries.CreatedDate }
      dateQueries.ModifiedDate = { ...this.queries.ModifiedDate }
      delete this.queries.CreatedDate
      delete this.queries.ModifiedDate

      str = this.urlFilters(this.queries, this.filtersConstants, 'infotape')

      if (this.queries.Name && this.queries.Name.value) {
        this.activeFilter(this.filtersConstants.Name, true)
      } else {
        this.activeFilter(this.filtersConstants.Name, false)
      }
      if (this.queries.Duration && this.queries.Duration.value) {
        this.activeFilter(this.filtersConstants.Duration, true)
      } else {
        this.activeFilter(this.filtersConstants.Duration, false)
      }
      if (this.queries.Resolution && this.queries.Resolution.value) {
        this.activeFilter(this.filtersConstants.Resolution, true)
      } else {
        this.activeFilter(this.filtersConstants.Resolution, false)
      }
      if (this.queries.CloseUp && this.queries.CloseUp.value) {
        this.activeFilter(this.filtersConstants.CloseUp, true)
      } else {
        this.activeFilter(this.filtersConstants.CloseUp, false)
      }
      if (this.queries.StartBy && this.queries.StartBy.value) {
        this.activeFilter(this.filtersConstants.StartBy, true)
      } else {
        this.activeFilter(this.filtersConstants.StartBy, false)
      }
      if (this.queries.EndsIn && this.queries.EndsIn.value) {
        this.activeFilter(this.filtersConstants.EndsIn, true)
      } else {
        this.activeFilter(this.filtersConstants.EndsIn, false)
      }
      if (this.queries.Background && this.queries.Background.value) {
        this.activeFilter(this.filtersConstants.Background, true)
      } else {
        this.activeFilter(this.filtersConstants.Background, false)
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
    resetForm() {
      // this.filters = ''
    },
    onFormClose() {
      this.filtersDefs.form.MediaInfo.form.MediaType.value = 1
    },
    activeFilter(value, active) {
      console.log(value)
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
    "cardTitle": "Video",
    "durationLabel": "Duration",
    "resolutionLabel": "Resolution",
    "closeUpLabel": "Close Up",
    "backgroundLabel": "Background",
    "startLabel": "Start By",
    "endLabel": "Ends In",
    "routeLabel": "Route",
    "routeForVisuaLabel": "Preview",
    "nameLabel": "Name",
    "modalTitle": "Video",
    "editModalTitle": "Edit Video",
    "headerElement": "Header",
    "description": "Description",
    "properties": "Video Properties",
    "editVideo": "Edit Video",
    "deleteVideo": "Delete Video"
  },
  "es": {
    "cardTitle": "Video",
    "durationLabel": "Duración",
    "resolutionLabel": "Resolución",
    "closeUpLabel": "Primer Plano",
    "backgroundLabel": "Último Plano",
    "startLabel": "Empieza por",
    "endLabel": "Termina en",
    "routeLabel": "Ruta",
    "routeForVisuaLabel": "Instantánea",
    "nameLabel": "Nombre",
    "modalTitle": "Video",
    "editModalTitle": "Editar Video",
    "headerElement": "Título",
    "description": "Descripción",
    "properties": "Propiedades del Video",
    "editVideo": "Editar Video",
    "deleteVideo": "Eliminar Video"
  }
}
</i18n>
