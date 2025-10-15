<template>
  <card-component
    :is-in-modal="false"
    :title="$t('emissions')"
    title-class="is-size-5"
    icon="television-classic"
    class="no-footer px-0 splitter-card"
  >
    <template #header-extra-content>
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
        :expand-on-hover="true"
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

            <b-menu-item
              icon="television-classic"
              :label="$t('add', { element: null })"
              @click.stop="addChildNode"
            ></b-menu-item>

            <b-menu-item
              v-show="selectedEmission"
              icon="pencil"
              :label="$t('edit', { element: null })"
              @click.stop="() => editChildNode(selectedEmission)"
            ></b-menu-item>

            <b-menu-item
              v-show="selectedEmission"
              icon="trash-can-outline"
              :label="$t('delete', { element: null })"
              @click.stop="() => deleteNode(selectedEmission)"
            ></b-menu-item>
          </b-menu-list>
        </template>
      </side-bar-tools>
    </template>
    <treeNodeSelector
      ref="treeSelector"
      :property-names="{ children: 'nodes' }"
      :tree-data="treeData"
      :is-loading="isLoading"
      :locale="$i18n.locale"
      :ctx-menu-allowed-depth="3"
      :ctx-menu-options="[
        {
          id: 'add',
          icon: 'television-classic',
          name: $t('add', { element: $t('emission') })
        }
      ]"
      :ctx-menu-item-options="[
        {
          id: 'add',
          icon: 'television-classic',
          name: $t('add', { element: $t('emission') })
        },
        {
          id: 'edit',
          icon: 'pencil',
          name: $t('edit', { element: $t('emission') })
        },
        {
          id: 'delete',
          icon: 'trash-can-outline',
          name: $t('delete', { element: $t('emission') })
        }
      ]"
      item-icon="television-classic"
      item-selected-icon="television-classic"
      item-expanded-icon="calendar-month-outline"
      item-collapsed-icon="calendar-month-outline"
      @onNodeSelected="nodeSelected"
      @ctxOptionClicked="handleCtxMenuClicked"
    />
  </card-component>
</template>

<script>
import { GenericFiltersMixin } from 'premium-tesh-ui-lib'
import dayjs from 'dayjs'
import TreeNodeSelector from '@/components/TreeNodeSelector.vue'
import SideBarTools from '@/components/SideBarTools.vue'
import emissionMixin from '@/mixins/emissionMixin.js'
require('dayjs/locale/es')
const localeData = require('dayjs/plugin/localeData')
dayjs.extend(localeData)

export default {
  name: 'Emissions',
  components: {
    TreeNodeSelector,
    SideBarTools
  },
  mixins: [emissionMixin, GenericFiltersMixin],
  props: {
    updateContent: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      filters: '',
      filtersCount: 1,
      manualFiltering: false,
      isLoading: false,
      treeData: this.$axios
        .get(
          `/Emission/TreeNode?culture=${this.$i18n.locale}&filters=${
            this.$store.state.selectedEmission
              ? 'id==' + this.$store.state.selectedEmission.id
              : `endDateTime>=${dayjs(this.serverTime).format(
                  'YYYY-MM-DD HH:mm:ss'
                )}`
          }`
        )
        .then(function (response) {
          return response.data
        })
        .catch(function (error) {
          // eslint-disable-next-line no-console
          console.log(error)
        }),
      toolsOpen: false,
      sidebarPos: 'static',
      selectedEmission: null
    }
  },
  computed: {
    getBasePath() {
      return !this.manualFiltering
        ? `/Emission/TreeNode?culture=${
            this.$i18n.locale
          }&filters=endDateTime>=${dayjs(this.serverTime).format(
            'YYYY-MM-DD HH:mm:ss'
          )},${this.filters}`
        : this.filters !== ''
        ? `/Emission/TreeNode?culture=${this.$i18n.locale}&filters=${this.filters}`
        : `/Emission/TreeNode?culture=${this.$i18n.locale}`
    },
    emissionPath() {
      return '/Emission'
    },
    serverTime() {
      return this.$store.state.serverTime
    }
  },
  watch: {
    updateContent(newVal) {
      if (newVal) this.updateTree()
    }
  },
  created() {
    dayjs.locale(this.$i18n.locale)
  },
  mounted() {
    if (this.$store.state.selectedEmission !== null) {
      this.manualFiltering = true
      setTimeout(() => {
        this.$refs.treeSelector.expandNode(this.$store.state.selectedEmission)
      }, 3000)
    }
  },
  beforeDestroy() {
    this.filterForm.TimeEmFilter.form.EndDateTime[
      'field-input'
    ].activeOperator = 'date'
    this.filterForm.TimeEmFilter.form.EndDateTime.value = null
  },
  methods: {
    updateTree() {
      this.isLoading = true
      this.toolsOpen = false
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
        .finally(() => {
          this.isLoading = false
          this.$emit('updated-contents')
          if (this.$store.state.selectedEmission)
            this.$refs.treeSelector.expandNode(
              this.$store.state.selectedEmission
            )
          this.$store.commit('updateSelectedInfEvent', null)
        })
    },
    updateFilters(queries) {
      this.queries = { ...this.queries, ...queries }
      this.filters = this.generateUrlFilters()
      this.updateTree()
    },
    countResults(queries, baseUrl) {
      this.queries = { ...this.queries, ...queries }
      const f = this.generateUrlFilters() || ''
      try {
        const url = `${baseUrl.split('?filters')[0]}&filters=${f}&allRecords=1`
        this.$axios.get(url).then((response) => {
          this.$nuxt.$emit('results-count', this.countEmissions(response.data))
        })
      } catch (error) {
        this.$nuxt.$emit('results-count', null)
        this.$buefy.snackbar.open({
          message: 'Error: ' + error,
          queue: false
        })
      }
    },
    resetForm() {
      // this.filters = ''
      // this.updateTree(this.getBasePath)
    },
    nodeSelected(newNode) {
      // Nodes with depth 3 means 4 level nodes (Level 1 year, Level 2 month, Level 3 day, Level 4 emission)
      if (newNode.depth === 3) {
        this.selectedEmission = newNode
        const em = {
          id: newNode.id,
          name: newNode.text,
          start: newNode.data.startDateTime,
          end: newNode.data.endDateTime,
          duration: newNode.data.duration,
          archived: newNode.data.archived,
          location: newNode.data.locationName
        }
        this.$store.commit('updateSelectedEmission', em)
        this.$cookies.setCookie('selected-emission', JSON.stringify(em))
        this.$store.commit('updateSelectedTemplate', null)
      } else this.selectedEmission = null
    },
    countEmissions(list) {
      let count = 0
      list.forEach((year) => {
        year.nodes.forEach((month) => {
          month.nodes.forEach((day) => {
            count += day.nodes.length
          })
        })
      })
      return count
    },
    handleCtxMenuClicked(option, node) {
      if (option.id === 'add') this.addChildNode()
      else if (option.id === 'edit') this.editChildNode(node)
      else if (option.id === 'delete') this.deleteNode(node)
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
    "nameLabel": "Name",
    "locationLabel": "Location",
    "eventsCount": "Number of events",
    "autoFilterEmission": "View current emissions"
  },
  "es": {
    "cardTitle": "Emisión",
    "modalTitle": "Emisión",
    "editModalTitle": "Editar Emisión",
    "placeholderName": "Introduzca {key}...",
    "nameLabel": "Nombre",
    "locationLabel": "Locación",
    "eventsCount": "Cantidad de Eventos",
    "autoFilterEmission": "Ver emisiones actuales"
  }
}
</i18n>
