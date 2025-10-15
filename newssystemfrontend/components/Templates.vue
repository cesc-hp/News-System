<template>
  <card-component
    :is-in-modal="false"
    :title="$t('templates')"
    title-class="is-size-5"
    icon="television-classic"
    class="no-footer px-0 splitter-card"
  >
    <template #header-extra-content>
      <b-tooltip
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
      </b-tooltip>
    </template>
    <context-menu
      id="template-context-menu"
      :options="[
        {
          icon: 'television-classic',
          name: $t('add', { element: $t('cardTitle') })
        }
      ]"
      @optionClicked="optionClicked"
    />
    <treeNodeSelector
      ref="treeSelector"
      :property-names="{ children: 'nodes' }"
      :tree-data="treeData"
      :locale="$i18n.locale"
      item-icon="file-cog"
      item-selected-icon="file-cog-outline"
      item-expanded-icon="folder-cog-outline"
      item-collapsed-icon="folder-cog"
      @onNodeSelected="nodeSelected"
    />
  </card-component>
</template>

<script>
import TreeNodeSelector from '@/components/TreeNodeSelector.vue'
import {
  AdvancedFilterComponent,
  TextComponent,
  SelectComponent,
  ContextMenu,
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'
import templateMixin from '@/mixins/templateMixin.js'
import dayjs from 'dayjs'
require('dayjs/locale/es')
const localeData = require('dayjs/plugin/localeData')
dayjs.extend(localeData)

export default {
  name: 'Templates',
  components: {
    TreeNodeSelector,
    ContextMenu
  },
  mixins: [templateMixin, GenericFiltersMixin],
  data() {
    return {
      treeData: this.$axios
        .get(`/EmissionTemplate/TreeNode`)
        .then(function (response) {
          return response.data
        })
        .catch(function (error) {
          // eslint-disable-next-line no-console
          console.log(error)
        }),
      filterForm: {
        TemplateFilter: {
          title: this.$t('templates'),
          icon: 'television-classic',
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
            WeekDay: {
              type: SelectComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('weekDayName'),
                placeholder: this.$t('placeholderSelect', {
                  key: this.$t('weekDayName').toLowerCase()
                }),
                expanded: true,
                isRequired: false,
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                optionName: 'name',
                optionItems: []
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        }
      },
      filters: '',
      filtersCount: 0,
      filtersConstants: {
        Name: 'Name',
        WeekDay: 'text'
      }
    }
  },
  computed: {
    getBasePath() {
      return this.filters !== ''
        ? `/EmissionTemplate/TreeNode?filters=${this.filters}`
        : `/EmissionTemplate/TreeNode`
    }
  },
  created() {
    dayjs.locale(this.$i18n.locale)
    this.weekDays = dayjs().localeData().weekdays()
    this.filterForm.TemplateFilter.form.WeekDay['field-input'].optionItems =
      this.weekDays
  },
  methods: {
    updateTree() {
      this.$axios
        .get(`${this.getBasePath}`)
        .then((response) => {
          this.treeData = response.data
          this.$refs.treeSelector.defineTreeData(this.treeData)
        })
        .catch((error) => {
          // eslint-disable-next-line no-console
          console.log(error)
        })
    },
    showFilterForm() {
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: this.filterForm,
          isInModal: true,
          filterType: 'templates',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardTitle: this.$t('templates'),
          cardSubtitle: this.$t('filter'),
          enableAdvancedSearch: false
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
      this.updateTree()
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

      if (this.queries.WeekDay && this.queries.WeekDay.value) {
        str =
          this.filtersConstants.WeekDay +
          this.queries.WeekDay.activeOperator +
          this.queries.WeekDay.value
        array.push(str)
      }

      if (this.queries.MaxResults) {
        str = `&pageSize=${this.queries.MaxResults}`
        array.push(str)
      }

      return array.join(',')
    },
    resetForm() {
      // this.filters = ''
      this.updateTree()
    },
    optionClicked(option) {
      this.addChildNode()
    },
    nodeSelected(newNode) {
      // Nodes with depth 1 means 2 level nodes (Level 1 weekDay, Level 2 template)
      if (newNode.depth === 1) {
        this.$store.commit('updateSelectedTemplate', {
          id: newNode.id,
          name: newNode.text
        })
        this.$store.commit('updateSelectedEmission', null)
      }
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Templates",
    "modalTitle": "Templates",
    "editModalTitle": "Edit Templates",
    "placeholderSelect": "Select a {key}...",
    "placeholderName": "Enter {key}...",
    "nameLabel": "Name",
    "weekDayName": "Week Day",
    "locationLabel": "Location"
  },
  "es": {
    "cardTitle": "Plantillas",
    "modalTitle": "Plantillas",
    "editModalTitle": "Editar Plantillas",
    "placeholderSelect": "Seleccione un(a) {key}...",
    "placeholder": "Introduzca una {key}...",
    "placeholderName": "Introduzca {key}...",
    "nameLabel": "Nombre",
    "weekDayName": "Día de la Semana",
    "locationLabel": "Locación"
  }
}
</i18n>
