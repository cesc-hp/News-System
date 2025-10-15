<template>
  <div class="escaleta">
    <splitpanes
      class="default-theme"
      :style="$mq === 'fullhd' ? `height: 89vh` : `height: 83.5vh`"
    >
      <pane>
        <timeline
          ref="timeline"
          :editable="{
            add: false,
            updateTime: true,
            updateGroup: false,
            remove: true,
            overrideItems: false
          }"
          :min="timelineStart || undefined"
          :max="timelineEnd || undefined"
          :on-add="addInfElement"
          :on-drop-object-on-item="addDataOnItem"
          :on-update="updateInfElement"
          :on-remove="onDeleteElement"
          :groups="currentTimelineGroups"
          :items="currentTimelineItems"
          :is-loading="timelineLoading"
          :context-menu-options="timelineCtxItems"
          @context-menu-open="handleTimelineCtxOpen"
          @context-menu-clicked="handleTimelineCtxClicked"
      /></pane>
    </splitpanes>
  </div>
</template>

<script>
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'
import Timeline from '@/components/Timeline'
import timelineMixin from '@/mixins/timelineMixin'
import infElementMixin from '@/mixins/infElementMixin'
import dayjs from 'dayjs'

export default {
  name: 'TimelinePanel',
  components: {
    Timeline,
    Splitpanes,
    Pane
  },
  mixins: [timelineMixin, infElementMixin],
  layout: 'previews',
  data() {
    return {
      watchInterval: null
    }
  },
  computed: {
    currentTimelineGroups() {
      return this.timelineGroups
    },
    currentTimelineItems() {
      return this.timelineLoading ? [] : this.timelineItems
    },
    elementTypesUrl() {
      return '/NewsElementType/GetAllAndComplex'
    }
  },
  watch: {
    '$store.state.selectedEmission'(newVal) {
      if (newVal) {
        this.timelineOffset = dayjs(newVal.start).diff(
          dayjs(newVal.start).hour(0).minute(0).second(0)
        )
        this.$store.commit('updateTimelineOffset', this.timelineOffset)

        this.timelineStart = dayjs(newVal.start)
          .hour(0)
          .minute(0)
          .second(0)
          .toDate()
        this.timelineEnd = dayjs(newVal.end).add(-this.timelineOffset).toDate()
        this.loadInfElementsByEmission()
      }
    }
  },
  created() {
    this.loadDepartures()
    this.loadElementTypes()
  },
  mounted() {
    this.watchInterval = setInterval(() => {
      const emission = this.$cookies.getCookie('selected-emission')
      if (emission) {
        this.$store.commit('updateSelectedEmission', JSON.parse(emission))
        setTimeout(() => {
          this.$cookies.deleteCookie('selected-emission')
        }, 995)
      }
    }, 1000)
  },
  beforeDestroy() {
    if (this.watchInterval) clearInterval(this.watchInterval)
  },
  methods: {
    loadInfElementData(element) {
      return new Promise((resolve, reject) => {
        const res = this.findTimelineItem(this.currentTimelineItems, element.id)
        this.elementInCtx = res
        if (res) resolve(res)
        else reject(new Error('Item not found'))
      })
    },
    loadElementTypes() {
      if (this.$store.state.elementTypes)
        this.elementTypes = this.$store.state.elementTypes
      else
        this.$axios
          .get(this.elementTypesUrl)
          .then((response) => {
            this.elementTypes = response.data
            this.$store.commit('updateElementTypes', response.data)
          })
          .catch((error) => {
            this.$buefy.toast.open({
              message: `Error: ${error.message}`,
              type: 'is-danger'
            })
          })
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
