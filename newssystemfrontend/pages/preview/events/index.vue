<template>
  <div class="escaleta">
    <splitpanes
      class="default-theme"
      :style="$mq === 'fullhd' ? `height: 89vh` : `height: 83.5vh`"
    >
      <pane> <inf-events /></pane>
    </splitpanes>
  </div>
</template>

<script>
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'
import InfEvents from '@/components/InfEvents'
import timelineMixin from '@/mixins/timelineMixin'

export default {
  name: 'EventsPanel',
  components: {
    InfEvents,
    Splitpanes,
    Pane
  },
  mixins: [timelineMixin],
  layout: 'previews',
  data() {
    return {
      watchInterval: null
    }
  },
  created() {
    this.loadDepartures()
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
    this.$store.commit('updateSelectedInfEvent', null)
    if (this.watchInterval) clearInterval(this.watchInterval)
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
