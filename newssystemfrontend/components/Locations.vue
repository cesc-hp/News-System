<template>
  <card-component
    :is-in-modal="false"
    :title="$t('cardTitle')"
    title-class="is-size-5"
    icon="map-marker-path"
    class="no-footer px-0"
  >
    <template #header-extra-content>
      <b-tooltip
        v-if="showCrudButtons"
        :label="$t('addChild', { node: selectedNodeText || null })"
        type="is-info"
        position="is-left"
        class="mr-1 my-2"
      >
        <b-button
          outlined
          rounded
          class="table-buttons"
          :disabled="
            treeData && treeData.length > 0 && selectedNodeText === '-'
          "
          type="is-info shadowed"
          icon-right="plus"
          @click.stop="addChildNode"
        ></b-button>
      </b-tooltip>
      <b-tooltip
        v-if="showCrudButtons"
        v-show="selected"
        :label="$t('editNode', { node: selectedNodeText || null })"
        type="is-primary"
        position="is-left"
        class="fadeIn animated slow mr-1 my-2"
      >
        <b-button
          outlined
          rounded
          class="table-buttons"
          :disabled="selectedNodeText === '-'"
          type="is-primary shadowed"
          icon-right="pencil"
          @click.stop="editNode(selected)"
        ></b-button>
      </b-tooltip>
      <b-tooltip
        v-if="showCrudButtons"
        v-show="selected"
        :label="$t('deleteNode', { node: selectedNodeText || null })"
        type="is-danger"
        position="is-left"
        class="fadeIn animated slow mr-4 my-2"
      >
        <b-button
          outlined
          rounded
          class="table-buttons"
          :disabled="selectedNodeText === '-'"
          type="is-danger shadowed"
          icon-right="trash-can"
          @click.stop="removeNode(selected)"
        ></b-button>
      </b-tooltip>
      <b-tooltip
        :label="$t('filter')"
        type="is-primary"
        position="is-left"
        class="ml-4 my-2 filter-button"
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
    <treeNodeSelector
      ref="treeSelector"
      :property-names="{ text: 'name', data: 'locationTags' }"
      :tree-data="treeData"
      :locale="$i18n.locale"
      :allow-drag="true"
      :ctx-menu-options="[
        {
          icon: 'map-marker-path',
          id: 'add',
          name: $t('add', { element: $tc('location') })
        }
      ]"
      :ctx-menu-item-options="ctxMenuLocationsOpt"
      :ctx-menu-allowed-depth="0"
      item-icon="tag-text"
      item-selected-icon="tag-text-outline"
      item-expanded-icon="office-building-marker-outline"
      item-collapsed-icon="office-building-marker"
      @onNodeSelected="onNodeSelected"
      @node-drag-finish="dragEnd"
      @ctxOptionClicked="handleCtxMenuClicked"
    />
  </card-component>
</template>

<script>
import { GenericFiltersMixin } from 'premium-tesh-ui-lib'
import TreeNodeSelector from '@/components/TreeNodeSelector.vue'
import locationMixin from '@/mixins/locationMixin.js'
import { onNodeSelected, nodeTags } from '~/composables/locations'

export default {
  name: 'Locations',
  components: {
    TreeNodeSelector
  },
  mixins: [locationMixin, GenericFiltersMixin],
  props: {
    showCrudButtons: {
      type: Boolean,
      default: true
    }
  },
  setup() {
    return { onNodeSelected }
  },
  data() {
    return {}
  },
  computed: {
    selectedTags() {
      return nodeTags.value
    },
    getBasePath() {
      return this.filters !== ''
        ? `/Location?filters=${this.filters}`
        : `/Location`
    }
  },
  methods: {
    dragEnd(target, destination) {
      this.filters = ''
      if (target.parentId) {
        this.loadFormData()
        this.form.parentId.value = destination.id
        this.form.locationTags.value = this.form.locationTags.render(
          this.selectedTags
        )

        const record = {}
        for (const key in this.form) {
          if (key === 'locationTags') {
            const arr = []
            Object.keys(this.form[key].value).forEach((element) => {
              arr.push(this.form[key].value[element])
            })
            record[key] = arr
          } else
            record[key] = this.form[key].save
              ? this.form[key].save(this.form[key].value)
              : this.form[key].value
        }
        this.$axios
          .put(this.getBasePath, record)
          .then(() => {
            this.$buefy.toast.open({
              message: this.$t('editSuccess'),
              type: 'is-success'
            })
          })
          .catch((error) => {
            this.$buefy.toast.open({
              message: `Error: ${error.message}`,
              type: 'is-danger'
            })
          })
      } else this.updateTree()
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Locations",
    "addChild": "New location for {node}",
    "insertNode": "Add {node}",
    "editNode": "Edit {node}",
    "locationName": "Location Name",
    "locationAction": "Locations",
    "deleteNode": "Delete {node}",
    "confirmDelete": "Are you sure you want to delete location {node}?",
    "newNode": "New element",
    "nameLabel": "Name",
    "tagPlaceholder": "Eneter a new Tag",
    "tagLabel": "Tag",
    "valueLabel": "Value"
  },
  "es": {
    "cardTitle": "Locaciones",
    "addChild": "Agregar en {node}",
    "insertNode": "Agregar {node}",
    "editNode": "Editar {node}",
    "locationName": "Nombre de la Locación",
    "locationAction": "Locaciones",
    "deleteNode": "Eliminar {node}",
    "confirmDelete": "¿Seguro que desea eliminar la locación {node}?",
    "newNode": "Nuevo elemento",
    "nameLabel": "Nombre",
    "tagPlaceholder": "Introduzca una etiqueta",
    "tagLabel": "Etiqueta",
    "valueLabel": "Valor"
  }
}
</i18n>
