<template>
  <card-component
    :is-in-modal="false"
    :title="$t('cardTitle')"
    title-class="is-size-5"
    icon="tools"
    class="no-footer px-0 splitter-card"
  >
    <template #header-extra-content>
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
          </b-menu-list>
        </template>
      </side-bar-tools>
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
    </template>
    <treeNodeSelector
      ref="treeSelector"
      :tree-data="items"
      :allow-custom-drag="isDraggEnabled || dragEnabled"
      :is-loading="isLoading"
      :locale="$i18n.locale"
      @onDragStart="infETypeDragged"
    />
    <!-- <drag-tree class="m-2" /> -->
  </card-component>
</template>

<script>
import {
  TextComponent,
  AdvancedFilterComponent,
  GenericFiltersMixin,
  RadioPicker
} from 'premium-tesh-ui-lib'
import TreeNodeSelector from '@/components/TreeNodeSelector.vue'
import typesMixin from '@/mixins/typesMixin'
import SideBarTools from '@/components/SideBarTools.vue'

export default {
  name: 'ElementsType',
  components: { TreeNodeSelector, SideBarTools },
  mixins: [GenericFiltersMixin, typesMixin],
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
            Code: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('code'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('code').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Type: {
              type: RadioPicker,
              default: null,
              // render: (v) => {
              //   return !v || v === '' || isNaN(v) ? (v = []) : v
              // },
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('elementType'),
                options: {
                  isSimple: this.$t('basic'),
                  isComplex: this.$t('complex'),
                  null: this.$t('any')
                },
                customClass: 'radio-group-is-block'
              }
            }
          }
        }
      },
      filters: '',
      filtersCount: 0,
      filtersConstants: {
        Name: 'name',
        Code: 'code',
        Type: 'elementType'
      },
      isLoading: false,
      sidebarPos: 'static',
      toolsOpen: false
    }
  },
  computed: {
    getBasePath() {
      return this.filters !== ''
        ? `/NewsElementType/GetAllAndComplex?filters=${this.filters}`
        : `/NewsElementType/GetAllAndComplex`
    },
    dragEnabled() {
      return this.$store.state.selectedInfEvent !== null
    }
  },
  created() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.isLoading = true
      this.toolsOpen = false
      this.$axios
        .get(this.getBasePath)
        .then((response) => {
          this.items = []
          const basicTypes = {
            text: this.$t('basic'),
            data: { icon: 'tools' },
            children: []
          }
          const complexTypes = {
            text: this.$t('complex'),
            data: { icon: 'tools' },
            children: []
          }
          response.data.forEach((element) => {
            element.icon = this.getElTypeIcon(element.elementType)
            const treeElement = {
              text: element.name,
              data: { ...element }
            }
            if (element.elementType < 5) {
              basicTypes.children.push(treeElement)
            } else {
              complexTypes.children.push(treeElement)
            }
          })
          if (basicTypes.children.length > 0) this.items.push(basicTypes)
          if (complexTypes.children.length > 0) this.items.push(complexTypes)

          // if (!this.filters || this.filters === '')
          //   this.$store.commit('updateElementTypes', this.items)
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError'),
            type: 'is-danger'
          })
          // eslint-disable-next-line no-console
          console.log(error)
        })
        .finally(() => (this.isLoading = false))
    },
    itemSelected(item, index) {},
    showFilterForm() {
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: this.filterForm,
          isInModal: true,
          filterType: 'elementsType',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardSubtitle: this.$t('filter'),
          cardTitle: this.$t('cardTitle'),
          enableAdvancedSearch: false,
          modalWidth: 550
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
      this.loadData()
    },
    resetForm() {
      // this.filters = ''
      // this.loadData()
    },
    generateUrlFilters() {
      const array = []
      let str = ''
      if (this.queries.Name && this.queries.Name.value) {
        str =
          this.filtersConstants.Name +
          this.queries.Name.activeOperator +
          this.queries.Name.value
        array.push(str)
      }
      if (this.queries.Code && this.queries.Code.value) {
        str =
          this.filtersConstants.Code +
          this.queries.Code.activeOperator +
          this.queries.Code.value
        array.push(str)
      }
      if (this.queries.Type && this.queries.Type.value) {
        str = `${this.filtersConstants.Type}${
          this.queries.Type.value !== 'null'
            ? this.queries.Type.value === 'isComplex'
              ? '==5'
              : '<5'
            : ''
        }`
        array.push(str)
      }
      if (this.queries.MaxResults) {
        str = `&pageSize=${this.queries.MaxResults}`
        array.push(str)
      }

      return array.join(',')
    },
    infETypeDragged(event, item) {
      if (this.dragEnabled || this.isDraggEnabled) {
        // event.stopPropagation()
        const obj = {
          // id: new Date(), // item.id,
          type: 'range',
          content: this.$t('newElement'),
          // start: new Date(),
          // end: new Date(new Date().getTime() + 5 * 60 * 1000),
          className: `${item.name}${item.elementType}`,
          title: `${item.data.code}`,
          elementType: item.data.id,
          elementTypeAndComplex: item.data.elementTypeAndComplex,
          typeName: item.data.name
        }

        event.dataTransfer.effectAllowed = 'move'
        event.dataTransfer.setData('text', JSON.stringify(obj))
      }
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Informative Element Types",
    "elementName": "Name",
    "nameLabel": "Name",
    "newElement": "New Element",
    "basic": "Basics",
    "complex": "Complex",
    "any": "Any type",
    "showComplexEl": "Complex Type Elements"
  },
  "es": {
    "cardTitle": "Tipos de Elementos Informativos",
    "elementName": "Nombre",
    "nameLabel": "Nombre",
    "newElement": "Nuevo Elemento",
    "basic": "Básicos",
    "complex": "Complejos",
    "any": "Cualquier tipo",
    "showComplexEl": "Elementos de Tipo Complejo"
  }
}
</i18n>
