<template>
  <div>
    <section class="section is-main-section">
      <splitter-master-details-component
        :is-loading="isLoading"
        :show-master-panel="showNamesPanel"
        :show-details-panel="showFieldsPanel"
        panels-wrapper="master-details-panels-container"
        :title="$t('cardTitle')"
      >
        <template slot="master-content"
          ><locations :class="{ 'sm-border-radius': $mq !== 'mobile' }"
        /></template>
        <template slot="details-content"
          ><tags :class="{ 'sm-border-radius': $mq !== 'mobile' }"
        /></template>
      </splitter-master-details-component>
    </section>
  </div>
</template>

<script>
import { SplitterMasterDetailsComponent } from 'premium-tesh-ui-lib'
import Locations from '@/components/Locations'
import Tags from '@/components/Tags'
import cellViewMixin from '@/mixins/cellViewMixin'

export default {
  name: 'Location',
  components: { SplitterMasterDetailsComponent, Locations, Tags },
  mixins: [cellViewMixin],
  data() {
    return {
      showFieldsPanel: true,
      isLoading: false
    }
  },
  head() {
    return {
      title: this.$config.appName
    }
  },
  computed: {
    titleStack() {
      return ['Admin', 'Tables']
    },
    showNamesPanel() {
      if (!this.cellView) {
        return true
      } else {
        if (this.showFieldsPanel === false) {
          return true
        }
        return false
      }
    }
  },
  methods: {}
}
</script>
<style lang="scss">
.locationEscaleta {
  padding: 20px;
}
</style>
<i18n>
{
  "en": {
    "cardTitle": "Locations & Tags",
    "modalTitle": "Edit element",
    
    "editButton": "Edit"
  },
  "es": {
    "cardTitle": "Locaciones y Etiquetas",
    "modalTitle": "Editar elemento",
    
    "editButton": "Editar"  
  }
}
</i18n>
