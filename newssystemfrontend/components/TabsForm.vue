<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <form novalidate @submit.prevent="handleSubmit(formSave)">
      <card-component
        :icon="cardIcon"
        :title="cardTitle"
        :title-class="cardTitleClass"
        :subtitle="cardSubtitle || (editionMode ? tr('edit') : '')"
        :subtitle-class="cardSubtitleClass"
        :is-in-modal="isInModal"
        :modal-width="cardWidth"
        :class="cardCustomClass"
        @modalClose="formClose"
      >
        <div class="container-fluid">
          <slot name="top-extra-content"></slot>
        </div>
        <div class="columns is-multiline mb-0">
          <template v-for="(item, i) in form">
            <div
              v-if="!item.hidden && !item.isTabContainer"
              :key="i"
              class="column"
              v-bind="item['field-wrapper']"
            >
              <component
                :is="item.type"
                v-model="item.value"
                v-bind="item['field-input']"
                :disabled="item.readonly"
                :locale="locale"
                v-on="item.events"
              />
            </div>
            <b-tabs
              v-else
              :key="i"
              v-model="activeTab"
              :multiline="multiline"
              class="column is-12"
            >
              <template v-for="tab in tabs">
                <b-tab-item
                  v-if="!tab.hidden"
                  :key="tab.id"
                  :value="tab.id"
                  :label="tab.label"
                >
                  <template v-for="(titem, key) in tab.form">
                    <div
                      v-if="!titem.hidden"
                      :key="key"
                      class="column"
                      v-bind="titem['field-wrapper']"
                    >
                      <component
                        :is="titem.type"
                        v-model="titem.value"
                        v-bind="titem['field-input']"
                        :disabled="titem.readonly"
                        :locale="locale"
                        v-on="titem.events"
                      />
                    </div>
                  </template>
                </b-tab-item>
              </template>
            </b-tabs>
          </template>
        </div>
        <template slot="footer" class="columns">
          <b-field
            class="column"
            grouped
            position="is-right"
            style="padding: 0"
          >
            <div class="control">
              <b-button
                type="is-light"
                v-bind="vbtn.close.props"
                :disabled="isLoading"
                @click="formClose"
              >
                <b-icon :icon="vbtn.close.icon" size="is-small" />
                <span>{{ tr('closeLabel') }}</span>
              </b-button>
              <b-button
                type="is-primary"
                v-bind="vbtn.save.props"
                :loading="isLoading"
                native-type="submit"
                style="margin-left: 0.5rem"
              >
                <b-icon :icon="vbtn.save.icon" size="is-small" />
                <span>{{ tr('saveLabel') }}</span>
              </b-button>
            </div>
          </b-field>
        </template>
      </card-component>
    </form>
  </ValidationObserver>
</template>

<script>
import { ValidationObserver } from 'vee-validate'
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
  name: 'TabsForm',
  components: { ValidationObserver },
  props: {
    // Locale string {en, es ...} for display language on component
    locale: { type: String, default: 'en' },
    multiline: { type: Boolean, default: false },
    tabs: { type: Array, default: () => [] },
    modalWidth: { type: Number, default: 500 },
    isInModal: { type: Boolean, default: true },
    cardIcon: { type: String, default: '' },
    cardTitle: { type: String, default: '' },
    cardSubtitle: { type: String, default: null },
    cardTitleClass: { type: String, default: 'is-size-4' },
    cardSubtitleClass: { type: String, default: 'is-size-5' },
    cardWidth: { type: Number, default: 400 },
    cardCustomClass: { type: String, default: '' },
    preventSubmit: { type: Boolean, default: false },
    currentTab: { type: String, default: '' },
    submitUrl: { type: String, default: '' },
    editionMode: { type: Boolean, default: false }
  },
  data() {
    return {
      form: {},
      vbtn: {
        close: {
          icon: 'close',
          label: i18n.t('closeLabel'),
          props: {}
        },
        save: {
          icon: 'content-save',
          label: i18n.t('saveLabel'),
          props: {},
          show: true
        }
      },
      isLoading: true,
      activeTab: null
    }
  },
  watch: {
    activeTab(newVal) {
      this.$emit('tabChange', newVal)
    },
    currentTab(newVal) {
      this.activeTab = newVal
    }
  },
  created() {
    i18n.locale = this.locale
    this.vbtn = Object.assign(this.vbtn, this.$attrs.vbtn || {})
    this.form = Object.assign(this.form, this.$attrs.form || {})
    this.updateButtonsText()
    this.formOpen()
    this.activeTab = this.currentTab
  },
  methods: {
    tr(key) {
      return i18n.t(key)
    },
    formClose() {
      for (const key in this.form) {
        this.form[key].value = null
        if (this.form[key].isTabContainer) {
          this.form[key].tabs = []
        }
      }
      this.$emit('form-close')
      if (this.isInModal) this.$parent.close()
    },
    formOpen() {
      for (const field in this.form) {
        if (this.form[field].isTabContainer) {
          this.form[field].tabs = []
          for (const tab in this.tabs) {
            // if (!this.tabs[tab].hidden) {
            this.form[field].tabs.push(
              Object.assign({}, this.tabs[tab].form || {})
            )
            for (const key in this.tabs[tab].form) {
              if (
                this.form[field] &&
                this.form[field].tabs[tab] &&
                this.form[field].tabs[tab][key]
              )
                this.form[field].tabs[tab][key].value = this.tabs[tab].form[key]
                  .render
                  ? this.tabs[tab].form[key].render(
                      this.tabs[tab].form[key].value
                    )
                  : this.tabs[tab].form[key].value ||
                    this.tabs[tab].form[key].default ||
                    null
            }
            // }
          }
        }
        this.form[field].value = this.$attrs.form[field].render
          ? this.$attrs.form[field].render(this.$attrs.form[field].value)
          : this.$attrs.form[field].value ||
            this.$attrs.form[field].default ||
            null
      }

      this.isLoading = false
    },
    formSave(e) {
      const record = {}
      for (const field in this.form) {
        if (this.form[field].isTabContainer) {
          this.form[field].value = []
          for (const item in this.form[field].tabs) {
            const rec = {}
            if (!this.tabs[item].hidden) {
              for (const tfield in this.form[field].tabs[item]) {
                rec[tfield] = this.form[field].tabs[item][tfield].save
                  ? this.form[field].tabs[item][tfield].save(
                      this.form[field].tabs[item][tfield].value
                    )
                  : this.form[field].tabs[item][tfield].value
              }
              this.form[field].value.push(rec)
            }
          }
          record[field] = this.form[field].save
            ? this.form[field].save(this.form[field].value)
            : this.form[field].value
        } else
          record[field] = this.form[field].save
            ? this.form[field].save(this.form[field].value)
            : this.form[field].value
      }
      console.log(record)
      this.isLoading = true
      if (this.preventSubmit) {
        this.$emit('onSubmit', record)
        this.formClose()
      } else if (this.editionMode) {
        // update data
        this.$axios
          .put(this.submitUrl, record)
          .then((response) => {
            this.$emit('form-saved', response.data)
          })
          .catch((error) => {
            this.$buefy.toast.open({
              message: error.message,
              type: 'is-danger'
            })
          })
          .finally(() => {
            this.isLoading = false
            this.formClose()
          })
      } else {
        // create
        this.$axios
          .post(this.submitUrl, record)
          .then((response) => {
            this.$emit('form-saved', response.data)
          })
          .catch((error) => {
            this.$buefy.toast.open({
              message: error.message,
              type: 'is-danger'
            })
          })
          .finally(() => {
            this.isLoading = false
            this.formClose()
          })
      }
    },
    updateButtonsText() {
      if (this.locale !== i18n.fallbackLocale)
        Object.keys(this.vbtn).forEach((button) => {
          if (this.vbtn[button].tooltip)
            this.vbtn[button].tooltip = i18n.t(`${button}Tooltip`)
          if (this.vbtn[button].label && this.vbtn[button].label !== '')
            this.vbtn[button].label = i18n.t(`${button}Label`)
          if (
            this.vbtn[button].placeholder &&
            this.vbtn[button].placeholder !== ''
          )
            this.vbtn[button].placeholder = i18n.t(`${button}Placeholder`)
        })
    }
  }
}
</script>

<style></style>
