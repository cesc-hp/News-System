<template>
  <div class="escaleta">
    <splitpanes
      class="default-theme"
      :style="$mq === 'fullhd' ? `height: 89vh` : `height: 83.5vh`"
    >
      <!-- Left Splitter -->
      <pane size="20"><templates /></pane>
      <!-- Main splitter (Left|CENTER|Right) -->
      <pane size="60">
        <splitpanes horizontal>
          <pane size="51"><inf-events /></pane>
          <pane size="49"
            ><timeline
              ref="timeline"
              :on-add="addInfElement"
              :on-drop-object-on-item="addDataOnItem"
              :on-update="updateInfElement"
              :on-remove="onDeleteElement"
              :groups="currentTimelineGroups"
              :items="currentTimelineItems"
              :is-loading="timelineLoading"
          /></pane>
        </splitpanes>
      </pane>
      <!-- Rgith Splitter -->
      <pane size="20">
        <b-carousel
          :arrow="arrow"
          :repeat="arrowBoth"
          :arrow-hover="arrowHover"
          :autoplay="autoPlay"
          :indicator="indicator"
          :indicator-background="indicatorBackground"
          :indicator-inside="indicatorInside"
          :indicator-mode="indicatorMode"
          :indicator-position="indicatorPosition"
          :indicator-style="indicatorStyle"
          :icon-pack="iconPack"
          :icon-prev="iconPrev"
          :icon-next="iconNext"
          :icon-size="iconSize"
          style="height: 100%"
        >
          <b-carousel-item v-for="(carousel, i) in carousels" :key="i">
            <div
              v-if="carousel.title == 'Slide 1'"
              class="pt-5"
              style="height: 100%"
            >
              <splitpanes horizontal>
                <pane size="100"><emissions /></pane>
              </splitpanes>
            </div>
            <div
              v-else-if="carousel.title == 'Slide 2'"
              class="pt-5"
              style="height: 100%"
            >
              <splitpanes horizontal>
                <pane size="50"><elements /></pane>
                <pane size="50"><elementsType /></pane>
              </splitpanes>
            </div>
            <div v-else class="pt-5" style="height: 100%">
              <splitpanes horizontal>
                <pane size="50"><transmitters /></pane>
                <pane size="50"><locations /></pane>
              </splitpanes>
            </div>
          </b-carousel-item>
        </b-carousel>
      </pane>
    </splitpanes>
  </div>
</template>

<script>
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'
import Emissions from '@/components/Emissions'
// import Elements from '@/components/Elements'
import Locations from '@/components/LocationsTreeFilter'
import InfEvents from '@/components/InfEvents'
import Timeline from '@/components/Timeline'
import Templates from '@/components/Templates'
import Elements from '@/components/Elements'
import ElementsType from '@/components/ElementsType'
import Transmitters from '@/components/Transmitters'
import infElementMixin from '@/mixins/infElementMixin'
import newsElementsMixin from '@/mixins/newsElementsMixin'
import timelineMixin from '@/mixins/timelineMixin'
import complexElementMixin from '@/mixins/complexElementMixin'
import typesMixin from '@/mixins/typesMixin'

export default {
  name: 'TemplatesRundown',
  components: {
    Splitpanes,
    Pane,
    Locations,
    Emissions,
    Timeline,
    InfEvents,
    Templates,
    Elements,
    ElementsType,
    Transmitters
  },
  mixins: [
    infElementMixin,
    newsElementsMixin,
    timelineMixin,
    complexElementMixin,
    typesMixin
  ],
  data() {
    return {
      autoPlay: false,
      arrow: true,
      arrowBoth: false,
      arrowHover: true,
      indicator: true,
      indicatorBackground: true,
      indicatorInside: true,
      indicatorMode: 'click',
      indicatorPosition: 'is-top',
      indicatorStyle: 'is-lines',
      iconPack: 'mdi',
      iconPrev: 'arrow-left',
      iconNext: 'arrow-right',
      iconSize: '',
      carousels: [
        { title: 'Slide 1' },
        { title: 'Slide 2' },
        { title: 'Slide 3' }
      ]
    }
  },
  computed: {
    currentTimelineGroups() {
      return this.timelineGroups
    },
    currentTimelineItems() {
      return this.timelineLoading ? [] : this.timelineItems
    }
  },
  watch: {
    elementTypes(newVal) {
      this.ElementForm.elementType['field-input'].optionItems = newVal
    }
  },
  created() {
    // this.loadElementTypes()
    this.loadDepartures()
    this.loadTemplates()
  },
  beforeDestroy() {
    this.$store.commit('updateSelectedEmission', null)
    this.$store.commit('updateSelectedTemplate', null)
    this.$store.commit('updateSelectedInfEvent', null)
  },
  mounted() {
    this.$watch(
      () => {
        return this.$store.state.selectedInfEvent
      },
      (newVal) => {
        if (newVal) {
          this.$store.commit('updateInfElement', null)
          this.loadInfElements()
        }
      }
    )
    this.prepareTabsForm()
  },
  methods: {
    addDataOnItem(objectData, item) {
      if (item) {
        objectData.content = objectData.elementName || item.content
        Object.assign(item.data, objectData)
      }
    },
    updateTimelineItems(items) {
      this.timelineItems = []
      this.createTimelineItems(items)
      this.timelineItems = items
    }
  }
}
</script>

<style lang="scss">
.carousel-items {
  height: 100%;
}

div.escaleta div.carousel-indicator.has-background.is-top {
  border-radius: 1.5rem;
  background-color: #716acab8;
}
div.escaleta div.carousel-arrow {
  padding-top: 1.4rem;
  // position: fixed;
  z-index: 1;
  .icon.has-icons-left {
    left: 0rem;
    top: 0%;
    transform: translateY(1%);
  }
  .icon.has-icons-right {
    right: 0rem;
    top: 0%;
    transform: translateY(1%);
  }
  &:hover .icon {
    opacity: 0.8;
  }
}
</style>
<i18n>
{
  "en": {
    "placeholderSelect": "Select {key}",
    "departurePath": "Departure Path"
  },
  "es": {
    "placeholderSelect": "Seleccionar {key}",
    "departurePath": "Dirección de Salida"
  }
}
</i18n>
