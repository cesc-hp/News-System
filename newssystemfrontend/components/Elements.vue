<template>
  <card-menu
    ref="cardMenu"
    :title="$t('cardTitle')"
    card-title-class="is-size-5"
    icon="tools"
    custom-class="splitter-card"
    :locale="$i18n.locale"
    :data-url="getBasePath"
    :items="items"
    :item-fields-for-label="['name']"
    :show-context-menu="true"
    :allow-drag="isDraggEnabled || dragEnabled"
    context-menu-id="elements-context-menu"
    :ctx-menu-options="menuOptions"
    :ctx-menu-item-options="itemCtxOptions"
    :is-loading="isLoading"
    :before-render-items="loadItemIcon"
    pagination-size="is-normal"
    @ctxOptionClicked="optionClicked"
    @itemSelected="itemSelected"
    @dragStart="infEDragged"
  >
    <template #card-header-extra-content>
      <!-- <b-tooltip
        :label="$t('filter')"
        type="is-primary"
        position="is-left"
        class="mr-2 my-2 filter-button"
      >
        <b-button
          type="is-primary is-light"
          icon-right="filter"
          outlined
          rounded
          class="table-buttons"
          @click.stop="showFilterForm"
        >
          <span v-show="filtersCount > 0" class="filter-badge">{{
            filtersCount
          }}</span>
        </b-button>
      </b-tooltip> -->
      <side-bar-tools
        :reduced="!toolsOpen"
        :position="sidebarPos"
        :expand-on-hover="false"
        :right="true"
        :icon-only-if-reduced="true"
        side-bar-icon="format-list-checkbox"
        type="is-white"
        side-bar-icon-size="mdi-18px"
        class="fadeIn animated slow ml-5"
        @sidebar-reduced="
          (val) => {
            sidebarPos = val ? 'static' : 'absolute'
            toolsOpen = !val
          }
        "
      >
        <template #side-bar-contents>
          <b-menu-list>
            <b-menu-item icon="filter" @click.stop="showFilterForm">
              <template #label>
                <span>{{ $t('filter') }}</span>
                <span v-show="filtersCount > 0" class="filter-badge">{{
                  filtersCount
                }}</span>
              </template>
            </b-menu-item>
            <template v-for="option in menuOptions">
              <b-menu-item
                :key="option.id"
                :icon="option.icon"
                :label="option.name"
                @click.stop="optionClicked(option)"
              ></b-menu-item>
            </template>
            <span v-show="selectedItem" class="menu-item-divider m-0"></span>
            <b-menu-item
              v-show="selectedItem"
              icon="pencil"
              :label="$t('edit', { element: null })"
              @click.stop="optionClicked({ id: 'edit' }, selectedItem)"
            ></b-menu-item>
            <b-menu-item
              v-show="selectedItem"
              icon="eye"
              :label="$t('view', { element: null })"
              @click.stop="optionClicked({ id: 'view' }, selectedItem)"
            ></b-menu-item>
          </b-menu-list>
        </template>
      </side-bar-tools>
    </template>
  </card-menu>
</template>

<script>
import {
  TextComponent,
  SelectComponent,
  AdvancedFilterComponent,
  CardMenu,
  FullDateTimePickerComponent,
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'
import newsElementsMixin from '@/mixins/newsElementsMixin'
import typesMixin from '@/mixins/typesMixin'
import SideBarTools from '@/components/SideBarTools.vue'

export default {
  name: 'Elements',
  components: { CardMenu, SideBarTools },
  mixins: [newsElementsMixin, GenericFiltersMixin, typesMixin],
  props: {
    isDraggEnabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      items: [],
      filterForm: {
        ElementsFilter: {
          title: this.$t('cardTitle'),
          icon: 'tools',
          form: {
            Name: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('elementName'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('elementName').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            ElementType: {
              type: SelectComponent,
              default: [],
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('elementType'),
                placeholder: this.$t('placeholderSelect', {
                  key: this.$t('elementType').toLowerCase()
                }),
                optionItems: [],
                optionId: 'id',
                optionName: 'name',
                isRequired: false,
                showClearIcon: true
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
        ElementType: 'elementType',
        CreatedBy: 'createdBy',
        CreatedDate: 'createdDate',
        ModifiedBy: 'modifiedBy',
        ModifiedDate: 'modifiedDate'
      },
      isLoading: false,
      reload: false,
      toolsOpen: false,
      sidebarPos: 'static',
      selectedItem: null
    }
  },
  computed: {
    getBasePath() {
      return this.reload
        ? ''
        : this.filters !== ''
        ? `/Elements?filters=${this.filters}`
        : `/Elements`
    },
    dragEnabled() {
      return this.$store.state.selectedInfEvent !== null
    }
  },
  mounted() {
    this.$watch(
      () => {
        return this.$store.state.elementTypes
      },
      (newVal) => {
        this.filterForm.ElementsFilter.form.ElementType[
          'field-input'
        ].optionItems = newVal
      }
    )
  },
  methods: {
    itemSelected(item, index) {
      this.selectedItem = item
    },
    showFilterForm() {
      this.filterForm.ElementsFilter.form.ElementType[
        'field-input'
      ].optionItems = this.$store.state.elementTypes

      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: this.filterForm,
          isInModal: true,
          filterType: 'elements',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardSubtitle: this.$t('filter'),
          cardTitle: this.$t('cardTitle'),
          enableAdvancedSearch: false,
          modalWidth: 550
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
      this.toolsOpen = false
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

      str = this.urlFilters(this.queries, this.filtersConstants)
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
      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'ModifiedDate',
          'ModifiedDate',
          dateQueries,
          this.filtersConstants
        )
      )

      return array.join(',')
    },
    infEDragged(event, item) {
      const obj = {
        id: item.id,
        type: 'range',
        content: item.name + `(${this.$t('editing')})`,
        // start: new Date(),
        // end: new Date(new Date().getTime() + 5 * 60 * 1000),
        title: `${item.code}`,
        style: `background: ${item.color}`,
        elementId: item.id,
        elementName: item.name,
        elementType: item.elementType,
        duration: item.duration || 0
      }

      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('text', JSON.stringify(obj))
    },
    onFormSave() {
      this.toolsOpen = false
      this.reload = true
      setTimeout(() => {
        this.reload = false
      }, 100)
    },
    onFormClose() {},
    loadItemIcon(items) {
      items.forEach((element) => {
        element.icon = this.getElTypeIcon(element.elementType)
      })
      return items
    },
    loadInfElementData(element) {
      return new Promise((resolve, reject) => {
        if (element) resolve((this.elementInCtx = element))
        else reject(new Error('Item not found'))
      })
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Informative Elements",
    "elementName": "Name",
    "elementType": "Type",
    "addNewElement": "Add {type}",
    "durationLabel": "Duration",
    "headerElement": "Header",
    "description": "Description",
    "titleLabel": "Title",
    "nameLabel": "Name",
    "textLabel": "Text",
    "departurePath": "Departure Path",
    "placeholderSelect": "Select a {key}..."
  },
  "es": {
    "cardTitle": "Elementos Informativos",
    "elementName": "Nombre",
    "elementType": "Tipo",
    "addNewElement": "Agregar {type}",
    "durationLabel": "Duración",
    "headerElement": "Título",
    "description": "Descripción",
    "backLabel": "Fondo",
    "titleLabel": "Título",
    "nameLabel": "Nombre",
    "textLabel": "Texto",
    "departurePath": "Dirección de Salida",
    "placeholderSelect": "Seleccione un(a) {key}..."
  }
}
</i18n>
