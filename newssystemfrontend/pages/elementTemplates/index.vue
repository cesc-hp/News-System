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
        <template slot="master-content">
          <card-menu
            :title="$t('templates')"
            card-title-class="is-size-5"
            icon="layers"
            :class="{ 'sm-border-radius': $mq !== 'mobile' }"
            :locale="$i18n.locale"
            :data-url="reload ? '' : getBasePath"
            :item-fields-for-label="['templateName']"
            :is-loading="isLoading"
            @itemSelected="itemSelected"
          >
            <template slot="card-header-extra-content">
              <b-tooltip
                :label="$t('addElement')"
                position="is-left"
                type="is-info"
                class="mr-1 mt-1"
              >
                <b-button
                  outlined
                  rounded
                  class="table-buttons"
                  type="is-info"
                  @click.stop="createInfElTemplate"
                >
                  <b-icon icon="plus" size="is-small" />
                </b-button>
              </b-tooltip>
              <b-tooltip
                v-show="selectedElementTempl !== null"
                :label="$t('editElement')"
                position="is-left"
                type="is-primary"
                class="fadeIn animated slow mr-1 mt-1"
              >
                <b-button
                  outlined
                  rounded
                  class="table-buttons"
                  type="is-primary"
                  @click.stop="editInfElTemplate"
                >
                  <b-icon icon="pencil" size="is-small" />
                </b-button>
              </b-tooltip>
              <b-tooltip
                v-show="selectedElementTempl !== null"
                :label="$t('deleteElement')"
                position="is-left"
                type="is-danger"
                class="fadeIn animated slow mr-1 mt-1"
              >
                <b-button
                  outlined
                  rounded
                  class="table-buttons"
                  type="is-danger"
                  @click.stop="deleteInfElTemplate"
                >
                  <b-icon icon="delete" size="is-small" />
                </b-button>
              </b-tooltip>
            </template>
          </card-menu>
        </template>
        <template slot="details-content">
          <table-component
            v-bind="tableDefs"
            :locale="$i18n.locale"
            class="no-header-container"
            :class="{ 'sm-border-radius': $mq !== 'mobile' }"
          >
            <template slot="header-extra-content">
              <b-tooltip
                v-if="cellView"
                position="is-left"
                label="Select fields container"
                class="card-header-extra-content"
                :triggers="['contextmenu']"
              >
                <b-button
                  type="is-primary"
                  outlined
                  size="is-small"
                  rounded
                  icon-left="import"
                  @click.stop="showFieldsPanel = false"
                ></b-button></b-tooltip
            ></template>
          </table-component>
        </template>
      </splitter-master-details-component>
    </section>
  </div>
</template>

<script>
import {
  TextComponent,
  SelectComponent,
  CardMenu,
  DynamicForm,
  ColorPicker,
  SplitterMasterDetailsComponent
} from 'premium-tesh-ui-lib'
import cellViewMixin from '@/mixins/cellViewMixin'
import DynamicField from '@/components/DynamicField'
import newsElementsMixin from '@/mixins/newsElementsMixin'

export default {
  name: 'ElementTemplates',
  components: {
    CardMenu,
    SplitterMasterDetailsComponent
  },
  mixins: [cellViewMixin, newsElementsMixin],
  data() {
    return {
      tableDefs: {
        headers: [
          {
            text: this.$t('paramLabel'),
            value: 'param',
            align: 'left',
            sortable: true
          },
          {
            text: this.$t('typeLabel'),
            value: 'type',
            align: 'left',
            sortable: true,
            rendervalue: (value) => {
              const res = value
                ? this.simpleElementsTypes.filter(
                    (element) => element.id === value
                  )
                : null

              return (res && res.length > 0 && res[0].name) || '---'
            }
          }
        ],
        title: this.$t('data'),
        headerIcon: 'layers-triple',
        records: []
      },
      filters: '',
      filtersCount: 0,
      selectedElementTempl: null,
      showFieldsPanel: true,
      isLoading: false,
      form: {
        id: {
          type: null,
          default: '',
          'field-wrapper': { style: 'display: none' },
          'field-input': {}
        },
        templateName: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-6' },
          'field-input': {
            label: this.$t('nameLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('nameLabel').toLowerCase()
            })
          }
        },
        color: {
          type: ColorPicker,
          default: '',
          'field-wrapper': { class: 'is-6' },
          'field-input': {
            label: this.$t('colorLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('colorLabel').toLowerCase()
            })
          },
          save: (v) => {
            return v || ''
          }
        },
        code: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('codeLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('codeLabel').toLowerCase()
            })
          }
        },
        fields: {
          type: DynamicField,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: '',
            parameters: [
              {
                param: {
                  type: TextComponent,
                  default: '',
                  'field-wrapper': { class: 'is-5' },
                  'field-input': {
                    label: this.$t('paramLabel')
                  }
                },
                type: {
                  type: SelectComponent,
                  default: '',
                  'field-wrapper': { class: 'is-5' },
                  'field-input': {
                    label: this.$t('typeLabel'),
                    expanded: true,
                    optionItems: [],
                    optionName: 'name',
                    optionId: 'id'
                  }
                }
              }
            ],
            ref: 'dynamicField'
          },
          events: {
            input: this.setDynamicValue
          },
          save(newVal) {
            const v = {}
            for (const index in newVal) {
              v[index] = {}
              Object.keys(newVal[index]).forEach((field) => {
                if (field !== 'duplicated') {
                  v[index][field] = newVal[index][field].save
                    ? newVal[index][field].save(newVal[index][field].value)
                    : newVal[index][field].value
                }
              })
            }

            return JSON.stringify(v)
          },
          render: (v) => {
            if (v) {
              try {
                const json = JSON.parse(v)
                return json
              } catch (error) {
                return null
              }
            }
          },
          value: null
        }
      },
      reload: false
    }
  },
  computed: {
    getBasePath() {
      return this.filters !== ''
        ? `/ElementTemplate?filters=${this.filters}`
        : `/ElementTemplate`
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
  created() {
    this.loadSimpleElTypes()
  },
  methods: {
    itemSelected(item, index) {
      this.selectedElementTempl = item
      this.showFieldsPanel = true
      const params = JSON.parse(item.fields)
      const keys = Object.keys(params)
      if (keys.length !== 0) {
        this.tableDefs.records.splice(0)
        keys.forEach((key) => {
          const obj = {}
          Object.keys(params[key]).forEach((element) => {
            Object.assign(obj, {
              [element]: params[key][element]
            })
          })
          this.tableDefs.records.push(obj)
        })
      }
    },
    createInfElTemplate() {
      this.cleanForm()
      this.form.fields['field-input'].parameters[0].type[
        'field-input'
      ].optionItems = this.simpleElTypes

      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.form,
          cardTitle: this.$t('cardTitle'),
          cardSubtitle: this.$t('addElement'),
          submitUrl: this.getBasePath,
          editionMode: false,
          isInModal: true,
          locale: this.$i18n.locale,
          cardWidth: 550
        },
        events: {
          'form-saved': () => {
            this.tableDefs.records = []
            this.reload = true
            setTimeout(() => {
              this.reload = false
            }, 100)
          }
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    editInfElTemplate() {
      this.form.fields['field-input'].parameters[0].type[
        'field-input'
      ].optionItems = this.simpleElTypes

      Object.keys(this.form).forEach((key) => {
        this.form[key].value = this.selectedElementTempl[key]
      })
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.form,
          cardTitle: this.$t('cardTitle'),
          cardSubtitle: this.$t('editElement'),
          submitUrl: this.getBasePath,
          editionMode: true,
          isInModal: true,
          locale: this.$i18n.locale,
          cardWidth: 550
        },
        events: {
          'form-saved': () => {
            this.selectedElementTempl = null
            this.tableDefs.records = []
            this.reload = true
            setTimeout(() => {
              this.reload = false
            }, 100)
          }
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    deleteInfElTemplate() {
      this.$buefy.dialog.confirm({
        message: this.$t('confirmMssg'),
        type: 'is-danger',
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        onCancel: () => (this.selectedElementTempl = null),
        onConfirm: () =>
          this.$axios
            .delete(`${this.getBasePath}/${this.selectedElementTempl.id}`)
            .then(() => {
              this.reload = true
              setTimeout(() => {
                this.reload = false
              }, 100)
            })
            .catch((error) => {
              this.$buefy.toast.open({
                message: error,
                type: 'is-danger'
              })
            })
            .finally(() => {
              this.selectedElementTempl = null
            })
      })
    },
    setDynamicValue(newVal) {
      if (newVal) this.form.fields.value = newVal
    },
    cleanForm() {
      Object.keys(this.form).forEach((key) => {
        if (typeof this.form[key] === 'object') this.form[key].value = null
      })
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Informative Element Templates",
    "modalTitle": "TV Show",
    "editModalTitle": "Edit TV Show",
    "typeLabel": "Type",
    "nameLabel": "Name",
    "data": "Data",
    "paramLabel": "Param",
    "addElement": "Add template",
    "editElement": "Edit template",
    "deleteElement": "Delete template",
    "colorLabel": "Element Color",
    "codeLabel": "Element Code"
  },
  "es": {
    "cardTitle": "Plantillas de Elementos Informativos",
    "modalTitle": "Show de TV",
    "editModalTitle": "Editar Show de TV",
    "typeLabel": "Tipo",
    "nameLabel": "Nombre",
    "data": "Datos",
    "paramLabel": "Parámetro",
    "addElement": "Agregar plantilla",
    "editElement": "Editar plantilla",
    "deleteElement": "Eliminar plantilla",
    "colorLabel": "Color del Elemento",
    "codeLabel": "Código del Elemento"
  }
}
</i18n>
