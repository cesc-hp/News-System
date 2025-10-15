<template>
  <div class="escaleta">
    <splitpanes
      class="default-theme"
      :style="$mq === 'fullhd' ? `height: 89vh` : `height: 83.5vh`"
    >
      <pane v-show="showLeft" :size="showRight ? '50' : '100'">
        <splitpanes horizontal>
          <pane v-if="visiblePanes && visiblePanes.includes(1)" size="50"
            ><elements :is-dragg-enabled="true"
          /></pane>
          <pane v-if="visiblePanes && visiblePanes.includes(2)"
            ><elementsType :is-dragg-enabled="true"
          /></pane>
        </splitpanes>
      </pane>
      <pane v-show="showRight" :size="showLeft ? '50' : '100'">
        <splitpanes horizontal>
          <pane v-if="visiblePanes && visiblePanes.includes(3)" size="50"
            ><transmitters :is-dragg-enabled="true"
          /></pane>
          <pane v-if="visiblePanes && visiblePanes.includes(4)"
            ><locations :is-dragg-enabled="true"
          /></pane>
        </splitpanes>
      </pane>
    </splitpanes>
  </div>
</template>

<script>
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'
import Elements from '@/components/Elements'
import ElementsType from '@/components/ElementsType'
import Locations from '@/components/LocationsTreeFilter'
import infElementMixin from '@/mixins/infElementMixin'
import Transmitters from '@/components/Transmitters'
import newsElementsMixin from '@/mixins/newsElementsMixin'
import complexElementMixin from '@/mixins/complexElementMixin'
import typesMixin from '@/mixins/typesMixin'

export default {
  name: 'RundownPreview',
  components: {
    Splitpanes,
    Pane,
    Locations,
    Elements,
    ElementsType,
    Transmitters
  },
  mixins: [infElementMixin, newsElementsMixin, complexElementMixin, typesMixin],
  layout: 'previews',
  data() {
    return {
      emissionUpdate: false,
      showTools: true
    }
  },
  computed: {
    visiblePanes() {
      return this.$store.state.visibleToolsPanes || [1, 2, 3, 4]
    },
    showLeft() {
      return this.visiblePanes.includes(1) || this.visiblePanes.includes(2)
    },
    showRight() {
      return this.visiblePanes.includes(3) || this.visiblePanes.includes(4)
    }
  },
  watch: {
    elementTypes(newVal) {
      this.ElementForm.elementType['field-input'].optionItems = newVal
    }
  },
  created() {
    this.loadTemplates()
  },
  mounted() {
    this.loadElementTypes()
    this.prepareTabsForm()
  },
  methods: {
    addDataOnItem(objectData, item) {
      if (item) {
        objectData.content = objectData.elementName || item.content
        Object.assign(item.data, objectData)
      }
    }
  }
}
</script>

<style lang="scss">
span.menu-item-divider:last-of-type {
  display: none;
}
</style>
<i18n>
{
  "en": {
    "placeholderSelect": "Select {key}",
    "departurePath": "Departure Path",
    "disengageTools" : "Disengage Tools",
    "engageTools" : "Engage Tools"
  },
  "es": {
    "placeholderSelect": "Seleccionar {key}",
    "departurePath": "Dirección de Salida",
    "disengageTools" : "Desacoplar Herramientas",
    "engageTools" : "Reacoplar Herramientas"
  }
}
</i18n>
