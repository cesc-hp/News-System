<template>
  <div class="escaleta">
    <splitpanes
      class="default-theme"
      :style="$mq === 'fullhd' ? `height: 89vh` : `height: 83.5vh`"
    >
      <pane>
        <emissions
          :update-content="emissionUpdate"
          @updated-contents="emissionUpdate = false"
      /></pane>
    </splitpanes>
  </div>
</template>

<script>
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'
import Emissions from '@/components/Emissions'

export default {
  name: 'EmissionsPanel',
  components: {
    Emissions,
    Splitpanes,
    Pane
  },
  layout: 'previews',
  data() {
    return {
      emissionUpdate: false,
      watchInterval: null
    }
  },
  computed: {
    visiblePanes() {
      return this.$store.state.visibleToolsPanes || [1, 2, 3, 4]
    }
  },
  watch: {
    '$store.state.eventsUpdated'(newVal) {
      this.emissionUpdate = newVal
    }
  },
  mounted() {
    this.watchInterval = setInterval(() => {
      const update = this.$cookies.getCookie('newEventsUpdate')
      if (update) {
        this.emissionUpdate = true
        this.$cookies.deleteCookie('newEventsUpdate')
      }
    }, 1000)
  },
  beforeDestroy() {
    this.$store.commit('updateSelectedEmission', null)
    this.$cookies.deleteCookie('selected-emission')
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
