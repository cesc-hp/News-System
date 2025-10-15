<template>
  <div style="height: 100%">
    <table-component
      :locale="$i18n.locale"
      :title="$i18n.t('cardTitle')"
      header-icon="tag-text"
      :headers="headers"
      :records="tagItems"
      :is-loading="isLoading"
    ></table-component>
  </div>
</template>

<script>
// import CardItemsList from '@/components/CardItemsList'
import { nodeSelected, nodeTags } from '~/composables/locations'

export default {
  name: 'Tags',
  // components: { CardItemsList },
  data() {
    return {
      icon: '',
      isLoading: false,
      headers: [
        {
          text: this.$t('tagLabel'),
          align: 'left',
          sortable: true,
          value: 'tag'
        },
        {
          text: this.$t('valueLabel'),
          value: 'value',
          align: 'left',
          sortable: true
        }
      ]
    }
  },
  computed: {
    getBasePath() {
      return `/Location`
    },
    selected() {
      return nodeSelected.value
    },
    tagItems() {
      const items = []
      nodeTags.value.forEach((element) => {
        const str = element.split(':')
        items.push({ tag: str[0], value: str[1] })
      })

      return items
    }
  }
}
</script>
<i18n>
  {
    "en": {
      "cardTitle": "Tags",
      "listPlaceholder": "Add tag: 'value'",
      "tagLabel": "Tag",
      "valueLabel": "Value"
    },
    "es": {
      "cardTitle": "Etiquetas",
      "listPlaceholder": "Añadir etiqueta: 'valor'",
      "tagLabel": "Etiqueta",
      "valueLabel": "Valor"
    }
  }
</i18n>
