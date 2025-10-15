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
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'
import newsElementsMixin from '@/mixins/newsElementsMixin'

export default {
  name: 'Imagen',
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
              label: this.$t('editImagen'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteImagen'),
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
        headerIcon: 'image',
        form: {}
      },
      filterForm: {
        ImageFilter: {
          title: this.$t('cardTitle'),
          icon: 'image',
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
        Resolution: 'resolution',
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
        ? `/ImagenElement?filters=${this.filters}`
        : `/ImagenElement`
    }
  },
  created() {
    this.filtersDefs.form.MediaInfo.form.MediaType.value = 3
    this.infotapeDefs.vtable.headers = this.ImageHeaders
    this.infotapeDefs.form = this.ImageForm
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
      if (this.queries.Route && this.queries.Route.value) {
        str =
          this.filtersConstants.Route +
          this.queries.Route.activeOperator +
          this.queries.Route.value
        array.push(str)
      }
      if (this.queries.RouteForView && this.queries.RouteForView.value) {
        str =
          this.filtersConstants.RouteForView +
          this.queries.RouteForView.activeOperator +
          this.queries.RouteForView.value
        array.push(str)
      }
      if (this.queries.Resolution) {
        if (this.queries.Resolution.value) {
          str =
            this.filtersConstants.Resolution +
            this.queries.Resolution.activeOperator +
            this.queries.Resolution.value
          array.push(str)
          this.activeFilter(this.filtersConstants.Resolution, true)
        } else {
          this.activeFilter(this.filtersConstants.Resolution, false)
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
    onFormClose() {
      this.filtersDefs.form.MediaInfo.form.MediaType.value = 3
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
    "cardTitle": "Imagen",
    "durationLabel": "Duration",
    "resolutionLabel": "Resolution",
    "backLabel": "Background",
    "startLabel": "Start By",
    "endLabel": "Ends In",
    "routeLabel": "Route",
    "routeForVisuaLabel": "Preview",
    "nameLabel": "Name",
    "modalTitle": "Imagen",
    "editModalTitle": "Edit Image",
    "headerElement": "Header",
    "description": "Description",
    "properties": "Image Properties",
    "editImagen": "Edit Imagen",
    "deleteImagen": "Delete Imagen"
  },
  "es": {
    "cardTitle": "Imagen",
    "durationLabel": "Duración",
    "resolutionLabel": "Resolución",
    "backLabel": "Fondo",
    "startLabel": "Empieza por",
    "endLabel": "Termina en",
    "routeLabel": "Ruta",
    "routeForVisuaLabel": "Instantánea",
    "nameLabel": "Nombre",
    "modalTitle": "Imagen",
    "editModalTitle": "Editar Imagen",
    "headerElement": "Título",
    "description": "Descripción",
    "properties": "Propiedades de la Imagen",
    "editImagen": "Editar Imagen",
    "deleteImagen": "Eliminar Imagen"
  }
}
</i18n>
