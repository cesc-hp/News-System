<template>
  <card-component
    :is-in-modal="false"
    :title="$t('cardTitle')"
    title-class="is-size-5"
    icon="map-marker-path"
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
            <b-menu-item
              icon="map-marker-path"
              :label="$t('add', { element: null })"
              @click.stop="
                handleCtxMenuClicked({
                  id: 'add',
                  name: $t('add', { element: null })
                })
              "
            ></b-menu-item>

            <b-menu-item
              v-show="selected"
              icon="pencil"
              :label="$t('edit', { element: null })"
              @click.stop="
                () =>
                  handleCtxMenuClicked(
                    { id: 'edit', name: $t('edit', { element: null }) },
                    selected
                  )
              "
            ></b-menu-item>

            <b-menu-item
              v-show="selected"
              icon="trash-can-outline"
              :label="$t('delete', { element: null })"
              @click.stop="
                () => handleCtxMenuClicked({ id: 'delete' }, selected)
              "
            ></b-menu-item>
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
      :property-names="{ text: 'name', data: 'locationTags' }"
      :tree-data="treeData"
      :locale="$i18n.locale"
      :allow-custom-drag="isDraggEnabled || dragEnabled"
      :ctx-menu-options="[
        {
          icon: 'map-marker-path',
          id: 'add',
          name: $t('add', { element: $tc('location') })
        }
      ]"
      :ctx-menu-item-options="ctxMenuLocationsOpt"
      :ctx-menu-allowed-depth="0"
      :is-loading="isLocationLoading"
      item-icon="tag-text"
      item-selected-icon="tag-text-outline"
      item-expanded-icon="office-building-marker-outline"
      item-collapsed-icon="office-building-marker"
      @onNodeSelected="onNodeSelected"
      @onDragStart="addDragElementInfo"
      @onDragFinish="dragEnd"
      @ctxOptionClicked="handleCtxMenuClicked"
    />
    <!-- <drag-tree class="m-2" /> -->
  </card-component>
</template>

<script>
import { GenericFiltersMixin } from 'premium-tesh-ui-lib'
import TreeNodeSelector from '@/components/TreeNodeSelector.vue'
import locationMixin from '@/mixins/locationMixin.js'
import { onNodeSelected } from '~/composables/locations'
import SideBarTools from '@/components/SideBarTools.vue'

export default {
  name: 'Locations',
  components: {
    TreeNodeSelector,
    SideBarTools
  },
  mixins: [locationMixin, GenericFiltersMixin],
  props: {
    isDraggEnabled: {
      type: Boolean,
      default: false
    }
  },
  setup() {
    return { onNodeSelected }
  },
  data() {
    return {
      filters: '',
      toolsOpen: false,
      sidebarPos: 'static',
      selectedItem: null,
      isLocationLoading: false
    }
  },
  computed: {
    getBasePath() {
      return this.filters !== ''
        ? `/Location?filters=${this.filters}`
        : `/Location`
    },
    dragEnabled() {
      return this.$store.state.selectedInfEvent !== null
    }
  },
  methods: {
    optionClicked(option, node) {
      if (option.id === 'add') this.addChildNode()
    },
    addDragElementInfo(event, targetNode) {
      if (this.dragEnabled || this.isDraggEnabled) {
        // event.stopPropagation()
        const objectItem = {
          locationId: targetNode.id,
          locationName: targetNode.text,
          target: 'item',
          content: 'objectItemData'
        }

        event.dataTransfer.effectAllowed = 'move'
        event.dataTransfer.setData('text', JSON.stringify(objectItem))
      }
    },
    dragEnd(targetNode, distinationNode) {
      if (this.dragEnabled) {
        // eslint-disable-next-line no-unused-vars
        const objectItem = {
          locationId: targetNode.id,
          target: 'item',
          content: 'objectItemData'
        }
        // event.dataTransfer.effectAllowed = 'move'
        // event.dataTransfer.setData('text', JSON.stringify(objectItem))
      }
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Locations",
    "locationName": "Location Name",
    "nameLabel": "Name",
    "tagPlaceholder": "Eneter a new Tag",
    "addChild": "New child of {node}",
    "tagLabel": "Tag",
    "valueLabel": "Value",
    "locationAction": "Locations",
    "insertNode": "Add {node}",
    "confirmDelete": "Are you sure you want to delete location {node}?"
  },
  "es": {
    "cardTitle": "Locaciones",
    "locationName": "Nombre de la Locación",
    "nameLabel": "Nombre",
    "tagPlaceholder": "Introduzca una etiqueta",
    "addChild": "Agregar hijo a {node}",
    "locationAction": "Locaciones",
    "tagLabel": "Etiqueta",
    "valueLabel": "Valor",
    "insertNode": "Agregar {node}",
    "confirmDelete": "¿Seguro que desea eliminar la locación {node}?"
  }
}
</i18n>
