<template>
  <input-suggest-component
    v-model="innerValue"
    v-bind="$attrs"
    class="ultra-file-uploader"
    :is-required="isRequired"
    :show-clear-icon="showClearIcon"
    :option-name="optionName"
    :option-id="optionId"
    :label-inside="labelInside"
    :label-on-border="labelOnBorder"
    :horizontal="horizontal"
    :max-suggestions="maxSuggestions"
    :min-length-to-show-list="minLengthToShowList"
    :debounce="debounce"
    :data-url="dataUrl"
    :locale="locale"
  >
    <template #extra-right-content>
      <b-button
        v-if="enableFilterModal"
        icon-left="magnify-scan"
        @click="showFilterModal"
      ></b-button>
      <b-button
        v-if="enableUppyUploader"
        :id="`uppy-uploader-trigger-${$parent._uid}`"
        icon-left="view-dashboard"
        :loading="uppyLoading"
      ></b-button>
      <uppy-file-uploader
        :is-in-modal="true"
        :uppy-id="uppyId || `${$parent._uid}`"
        :trigger="`#uppy-uploader-trigger-${$parent._uid}`"
        :tus-endpoint="tusEndpoint"
        :allowed-file-types="allowedFileTypes"
        :max-number-of-files="maxNumberOfFiles"
        :min-number-of-files="minNumberOfFiles"
        :max-file-size="maxFileSize"
        :meta-fields-form="metaFieldsForm"
        :locale="locale"
        :placeholder="uppyPlaceholder"
        :before-file-added="uppyBeforeFileAdded"
        :before-files-upload="uppyBeforeFilesUpload"
        @uppy-close="showUppy = false"
        @upload-success="
          (file, response) => {
            getMediaInfo(getFileId(response))
          }
        "
      />
    </template>
  </input-suggest-component>
</template>

<script>
import InputSuggestComponent from '@/components/InputSuggestComponent'
import UppyFileUploader from '@/components/UppyFileUploader.vue'
import CarouselSearcher from '@/components/CarouselSearcher'
import Vue from 'vue'
import VueI18n from 'vue-i18n'
import messages from './messages'

Vue.use(VueI18n)

const i18n = new VueI18n({
  locale: 'en',
  fallbackLocale: 'en',
  vueI18nLoader: true,
  messages
})
export default {
  name: 'UltraFileUploader',
  components: { InputSuggestComponent, UppyFileUploader },
  props: {
    value: {
      type: null,
      default: null
    },
    labelInside: {
      type: Boolean,
      default: false
    },
    labelOnBorder: {
      type: Boolean,
      default: false
    },
    // 	The property in a suggestion object to display in a list. Supports dotted paths.
    optionName: {
      type: String,
      default: undefined
    },
    // The property in a suggestion object to use as a unique key. Supports dotted paths.
    optionId: {
      type: String,
      default: undefined
    },
    // The maximum amount of suggestions to display. Set to 0 for infinite suggestions.
    maxSuggestions: {
      type: Number,
      default: 10
    },
    // The minimum amount of symbols in input to trigger suggestion list. Starts behaving as a dropdown menu, if the value is 0.
    minLengthToShowList: {
      type: Number,
      default: 1
    },
    // Determines the list debounce (a time between the input event and a function execution).
    debounce: {
      type: Number,
      default: 200
    },
    // Url for search data
    dataUrl: {
      type: String,
      default: undefined
    },
    // Param for URL filter
    filterParam: {
      type: String,
      default: 'SearchText'
    },
    showClearIcon: {
      type: Boolean,
      default: false
    },
    // Hide validation styles
    hideValidation: {
      type: Boolean,
      default: false
    },
    horizontal: {
      type: Boolean,
      default: true
    },
    isRequired: {
      type: Boolean,
      default: true
    },
    // Locale string {en, es ...} for display language on component
    locale: {
      type: String,
      default: 'en'
    },
    //  Array of wildcards image/*, exact mime types image/jpeg, or file extensions
    allowedFileTypes: {
      type: Array,
      default: () => ['image/*', 'video/*']
    },
    maxNumberOfFiles: {
      type: Number,
      default: 1
    },
    minNumberOfFiles: {
      type: Number,
      default: null
    },
    closeOnFinish: {
      type: Boolean,
      default: true
    },
    //  Maximum file size in bytes for each individual file
    maxFileSize: {
      type: Number,
      default: null
    },
    metaFieldsForm: {
      type: Object,
      default: () => {}
    },
    tusEndpoint: {
      type: String,
      default: 'files'
    },
    enableUppyUploader: {
      type: Boolean,
      default: true
    },
    enableFilterModal: {
      type: Boolean,
      default: true
    },
    filterModalWidth: {
      type: Number,
      default: 550
    },
    // Max number of tries to await media notifications
    awaitMediaTries: {
      type: Number,
      default: 0
    },
    // Media status object. Update this with media notifications.
    // MediaProgresInfo object must be like: { fileId: "", status: 0/1, progress: {} }
    mediaProgressInfo: {
      type: Object,
      default: null
    },
    // Defines Uppy instance ID
    uppyId: {
      type: String,
      default: null
    },
    // Defines Uppy instance ID
    uppyPlaceholder: {
      type: String,
      default: null
    },
    // Perform an operation with (currentFile, files,message) before add to Uppy
    uppyBeforeFileAdded: {
      type: Function,
      default: null
    },
    // Perform an operation with (files,message) before upload by Uppy
    uppyBeforeFilesUpload: {
      type: Function,
      default: null
    }
  },
  data() {
    return {
      innerValue: '',
      showUppy: false,
      filtersDefs: {},
      resultsDefs: {},
      uppyLoading: false,
      tries: 60
    }
  },
  watch: {
    innerValue(newVal) {
      this.$emit('input', newVal)
    },
    value(newVal) {
      this.innerValue = newVal
    }
  },
  created() {
    i18n.locale = this.locale
    this.filtersDefs = Object.assign(
      this.filtersDefs,
      this.$attrs.filtersDefs || {}
    )
    this.resultsDefs = Object.assign(
      this.resultsDefs,
      this.$attrs.filterResultsDefs || {}
    )
    this.innerValue = this.value
    this.tries = this.awaitMediaTries
  },
  methods: {
    showFilterModal() {
      this.$buefy.modal.open({
        parent: this,
        component: CarouselSearcher,
        props: {
          locale: this.locale,
          dataUrl: this.dataUrl,
          cardTitle: this.filtersDefs.title,
          cardWidth: this.filterModalWidth,
          filtersDefs: this.filtersDefs,
          resultsDefs: this.resultsDefs
        },
        events: {
          'selected-results': (newVal) => {
            this.innerValue = newVal
          },
          'clear-form': () => {
            this.$emit('clear-form')
          }
          // 'count-results': (q) => this.countResults(q, this.getBasePath),
          // 'clear-filters': this.resetForm
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    tr(key, param = null) {
      return i18n.t(key, param)
    },
    getFileId(response) {
      const str = response.uploadURL.split(`${this.tusEndpoint}/`)
      return str && str.length > 1 ? str[1] : null
    },
    // Get all media Info and metadata from endpoint after media Upload
    getMediaInfo(mediaId) {
      if (mediaId) {
        this.uppyLoading = true
        // After max number of tries perform request for Media Info
        // Keep tracking notification to know media status
        if (this.tries <= 0)
          this.$axios
            .get(`${this.dataUrl}/${mediaId}`)
            .then((response) => {
              this.innerValue = response.data
            })
            .catch((error) => {
              // eslint-disable-next-line no-console
              console.log(error)
              this.innerValue = null
            })
            .finally(() => (this.uppyLoading = false))
        else if (
          this.mediaProgressInfo &&
          this.mediaProgressInfo.fileId === mediaId
        ) {
          // Assumes progress has all needed metadata for media
          this.innerValue = Object.assign({}, this.mediaProgressInfo, {
            byUppy: true
          })
          this.uppyLoading = false
        } else
          setTimeout(() => {
            this.tries--
            this.getMediaInfo(mediaId)
          }, 1000)
      }
    }
  }
}
</script>

<style></style>
