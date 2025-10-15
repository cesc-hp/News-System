<template>
  <div>
    <section class="section is-main-section">
      <tree-node-selector
        :tree-data="treeData"
        :checkbox="true"
        :locale="$i18n.locale"
      />
      <b-button @click.stop="showDynamicPage('emission')" />
      <b-button @click.stop="showDynamicPage('location')" />
      <b-button @click.stop="showDynamicPage('toolPanes')" />
      <!-- <server-table-component
        ref="tvshow"
        :data-url="'/tvshow'"
        v-bind="tvShowDefs"
        :locale="$i18n.locale"
      >
      </server-table-component>
      <input-media-visualizer
        label="Preview"
        :show-expand-icon="true"
        media-mime-type="video/mp4"
        value="https://cdn.theguardian.tv/webM/2015/07/20/150716YesMen_synd_768k_vp8.webm"
      />
      <drag-drop-window
        :is-open="showText"
        :title="'Hola mundo?'"
        @toogleOpen="showText = !showText"
      >
        <text-editor placeholder="Write your text..." />
      </drag-drop-window> -->
      <!-- <drag-drop-window
        :is-open="showVideo"
        :title="'Video Example'"
        @toogleOpen="showVideo = !showVideo"
      >
        <VideoPlayer />
      </drag-drop-window> -->
      <!-- <b-button @click="showVideo = true" /> -->
    </section>
  </div>
</template>

<script>
import {
  TextComponent
  // DragDropWindow,
  // TextEditor,
  // InputMediaVisualizer
} from 'premium-tesh-ui-lib'
import TreeNodeSelector from '@/components/TreeNodeSelector.vue'

export default {
  name: 'TVShow',
  components: {
    // DragDropWindow,
    // TextEditor,
    // VideoPlayer,
    // InputMediaVisualizer
    TreeNodeSelector
  },
  data() {
    return {
      tvShowDefs: {
        vtable: {
          headers: [
            {
              text: this.$t('nameLabel'),
              value: 'name',
              align: 'left',
              sortable: true
            },
            {
              text: '',
              value: '',
              fixed: true,
              sortable: false,
              class: 'pa-1 is-inline-flex',
              action: true
            }
          ]
        },
        title: this.$t('cardTitle'),
        headerIcon: 'head',
        form: {
          name: {
            type: TextComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('nameLabel')
            }
          }
        }
      },
      showText: true,
      showVideo: true,
      treeData: [
        { text: 'Item 1', state: { visible: false } },
        { text: 'Item 2', data: { customProp: 'AAAAAAAAAAAAAAAAAAAA' } },
        {
          text: 'Item 3',
          state: { selected: true },
          children: [
            { text: 'Item 5.1' },
            { text: 'Item 5.2', state: { selectable: false } }
          ]
        },
        {
          text: 'Item 4',
          children: [
            { text: 'Item 5.1' },
            { text: 'Item 5.2', state: { selectable: false } }
          ]
        },
        {
          text: 'Item 5',
          children: [
            { text: 'Item 5.1', state: { disabled: true } },
            { text: 'Item 5.2', state: { selectable: false } }
          ]
        }
      ],
      filters: ``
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
    }
  },
  created() {},
  methods: {
    showDynamicPage(page) {
      const routeUrl = this.$router.resolve({
        path: `/preview/${page}${this.filters ? '/' + this.filters : ''}`
      })
      window.open(routeUrl.href, '_blank')
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "TV Show",
    "modalTitle": "TV Show",
    "editModalTitle": "Edit TV Show",
    "nameLabel": "Name",
    "basic": "Basics",
    "complex": "Complexs"
  },
  "es": {
    "cardTitle": "Show de TV",
    "modalTitle": "Show de TV",
    "editModalTitle": "Editar Show de TV",
    "nameLabel": "Nombre",
    "basic": "Básicos",
    "complex": "Complejos"
  }
}
</i18n>
