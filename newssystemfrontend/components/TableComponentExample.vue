<template>
  <card-component
    class="table-container no-footer"
    :icon="headerIcon"
    :title="title || $attrs.title"
    :title-class="titleClass"
    :subtitle="subtitle"
    :subtitle-class="subtitleClass"
    :is-in-modal="false"
    @contextmenu="$emit('container-contextmenu', $event)"
  >
    <template slot="header-extra-content">
      <slot name="header-extra-content"></slot>
    </template>
    <div class="container mt-3" style="max-width: 100%">
      <div class="card-toolbar columns is-flex is-vcentered is-multiline">
        <div class="column">
          <slot name="header-buttons" />
        </div>
        <div class="column is-inline-flex" style="justify-content: flex-end">
          <b-tooltip
            :label="vbtn.clear.tooltip"
            position="is-left"
            :type="vbtn.clear.type"
          >
            <b-button
              v-if="selectable && vbtn.clear.show && selectedRecord"
              v-bind="vbtn.clear.props"
              :type="vbtn.clear.type"
              @click="selectedRecord = null"
            >
              <b-icon :icon="vbtn.clear.icon" size="is-small" />
              {{ vbtn.clear.label }}
            </b-button>
          </b-tooltip>
          <slot name="right-header-content"></slot>
          <b-field
            v-if="showFilter"
            class="ml-2"
            style="width: 100%; min-width: 8rem"
          >
            <b-input
              v-model="filterText"
              :placeholder="vbtn.filter.placeholder"
              expanded
              type="search"
              @keyup.native.enter="onFilter"
            ></b-input>
            <p class="control">
              <b-button v-bind="vbtn.filter.props" @click="onFilter">
                <b-icon :icon="vbtn.filter.icon" size="is-small" />
                {{ vbtn.filter.label }}
              </b-button>
            </p>
          </b-field>
        </div>
      </div>
    </div>
    <b-table
      :data="records"
      :draggable="draggable"
      :loading="isLoading"
      :sticky-header="stickyHeaders"
      :striped="true"
      :hoverable="true"
      :selected.sync="selectedRecord"
      scrollable
      :row-class="rowClass"
      :opened-detailed="openedDetails"
      :detailed="isDetailed"
      detail-key="id"
      :detail-transition="$attrs.detailTransition"
      :show-detail-icon="isDetailed && showDetailIcon"
      :default-sort-direction="defaultSortDirection"
      :sort-icon="sortIcon"
      @sort="onSort"
      @details-open="(row) => $emit('detailsOpen', row)"
      @details-close="(row) => $emit('detailsClose', row)"
      @contextmenu="emitCtxMenuEvent"
      @dragstart="dragstart"
      @dragover="dragover"
      @dragleave="dragleave"
      @drop="onDrop"
    >
      <b-table-column
        v-for="(header, index) in headers"
        :key="header.value + index"
        :header-class="header.class"
        :cell-class="header.class"
        :label="header.text"
        :field="header.value"
        :style="`text-align: ${header.align || 'left'}`"
        :sortable="header.sortable"
      >
        <template v-if="customHeaders" #header="{ column }">
          <div class="columns">
            <div class="column pt-4">
              {{ column.label }}
            </div>
            <div
              v-if="field === header.value"
              class="column is-narrow pt-4 p-0"
            >
              <span v-if="order === 'asc'">
                <b-icon type="is-primary" icon="arrow-down" size="is-small">
                </b-icon>
              </span>
              <span v-else>
                <b-icon type="is-primary" icon="arrow-up" size="is-small">
                </b-icon>
              </span>
            </div>
            <div class="column is-narrow">
              <div
                v-if="header.filter.useFilter === true"
                @click.stop="emitFilterForm(header.value)"
              >
                <b-icon
                  icon="filter"
                  class="pt-4 m-0"
                  :type="header.filter.isActive ? 'is-success' : 'is-primary'"
                  size="is-small"
                />
              </div>
            </div>
          </div>
        </template>
        <template #default="props">
          <span v-if="header.action">
            <template>
              <slot name="row-buttons" :record="props.row" />
            </template>
          </span>
          <span v-else>
            <template v-if="header.render">
              <component
                :is="header.render.type"
                v-if="header.value !== ''"
                v-bind="{
                  ...header.render.props,
                  value: header.render.rendervalue
                    ? header.render.rendervalue(
                        props.row[header.value],
                        props.row
                      )
                    : props.row[header.value]
                }"
                v-on="header.render.events"
              />
              <component
                :is="header.render.type"
                v-else
                v-bind="{
                  ...header.render.props,
                  value: header.render.rendervalue
                    ? header.render.rendervalue(props.row)
                    : props.row
                }"
                v-on="header.render.events"
              />
            </template>
            <template v-else>{{
              header.rendervalue
                ? header.rendervalue(props.row[header.value], props.row)
                : props.row[header.value]
            }}</template>
          </span>
        </template>
      </b-table-column>

      <template #detail="props">
        <slot name="detail" :props="props.row" />
      </template>
      <template slot="empty">
        <section class="section p-3">
          <div class="content has-text-grey has-text-centered">
            <p>
              <b-icon icon="emoticon-sad" size="is-large"></b-icon>
            </p>
            <p>{{ tr('noDataMssg') }}</p>
          </div>
        </section>
      </template>

      <template slot="footer">
        <slot name="footer"></slot>
      </template>
    </b-table>
  </card-component>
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
  name: 'TableComponent',
  components: {
    ValidationObserver
  },
  props: {
    dataUrl: {
      type: String,
      default: null
    },
    title: {
      type: String,
      default: 'Table Component'
    },
    titleClass: {
      type: String,
      default: 'is-size-5'
    },
    subtitle: {
      type: String,
      default: undefined
    },
    subtitleClass: {
      type: String,
      default: 'is-size-6'
    },
    headerIcon: {
      type: String,
      default: 'table-star'
    },
    headers: {
      type: Array,
      default: () => []
    },
    stickyHeaders: {
      type: Boolean,
      default: true
    },
    records: {
      type: Array,
      default: () => []
    },
    selected: {
      type: Object,
      default: null
    },
    selectable: {
      type: Boolean,
      default: false
    },
    draggable: {
      type: Boolean,
      default: false
    },
    dragEffect: {
      type: String,
      default: 'copy'
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    isDetailed: {
      type: Boolean,
      default: false
    },
    showDetailIcon: {
      type: Boolean,
      default: true
    },
    showSearchFilter: {
      type: Boolean,
      default: false
    },
    rowClass: { type: Function, default: undefined },
    // Locale string {en, es ...} for display language on component
    locale: {
      type: String,
      default: 'en'
    },
    customHeaders: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      selectedRecord: this.selected,
      columnCount: 0,
      isLoadingElement: false,
      paginated: false,
      backendPagination: false,
      checkedRows: [],
      openedDetails: [],
      totalRecords: 0,
      showFilter: false, // show/hide
      showForm: false,
      validFilter: true, // form validation
      validForm: true,
      editingRow: null, // for row editing... null or row object
      cursor: '', // infinite scroll cursor
      selectedId: null, //  selected record Id
      draggingRowIndex: null, // row index selected for drag action start
      defaultSortDirection: 'asc',
      order: 'asc',
      field: '-1',

      createUrl: '',
      updateUrl: '',
      findUrl: '',
      findDataFieldResult: 'results',
      findRecordsCount: '',
      findSearchField: '',
      sortTypeField: '',
      paginationPageField: '',
      paginationLengthField: '',
      idName: 'id',
      includeIdNameUpdate: true,
      infinite: false, // either paged or infinite scroll
      inline: { create: false, update: false, delete: true }, // inline functionality
      // title: "",
      modalTitle: '',
      modalTitleClass: '',
      // headerIcon: null,
      filters: null,
      filterText: null,
      form: null,
      crud: {
        // operations
        create: async (payload) => {
          let dataUrl = ''
          if (this.createUrl) {
            dataUrl = this.createUrl
          } else {
            dataUrl = this.dataUrl
          }
          if (dataUrl) {
            try {
              const record = payload.record
              // let { record: { content }, parentId } = payload
              const { data } = await this.$axios.post(`${dataUrl}`, record)
              return { status: 201, data }
            } catch (e) {
              return { status: e.response.status, error: e.toString() }
            }
          }
        },
        update: async (payload) => {
          let dataUrl = ''
          if (this.updateUrl) {
            dataUrl = this.updateUrl
          } else {
            dataUrl = this.dataUrl
          }
          if (this.dataUrl) {
            try {
              const content = payload.record
              const { data } = await this.$axios.put(`${dataUrl}`, content)
              return { status: 200, data }
            } catch (e) {
              return { status: e.response.status, error: e.toString() }
            }
          } else {
            return { status: 500, error: '' }
          }
        },
        delete: async (id) => {
          if (this.dataUrl) {
            try {
              const { data } = await this.$axios.delete(`${this.dataUrl}/${id}`)
              return { status: 200, data }
            } catch (e) {
              return { status: e.response.status, error: e.toString() }
            }
          } else {
            return { status: 500, error: '' }
          }
        },
        find: async ({
          parentId,
          pagination,
          filter
          // filters = {},
          // sorters = {}
        }) => {
          if (this.dataUrl) {
            let records = []
            let totalRecords = 0
            const { page, itemsPerPage, sortField, sortOrder } = pagination // sortBy, descending
            const { select } = this.pageDefaults

            let params = {
              [this.paginationPageField]: page,
              [this.paginationLengthField]: itemsPerPage
            }
            // let params = {
            //   page, // > 0 ? page - 1 : 0,
            //   length: itemsPerPage
            // }
            if (filter) {
              params = {
                ...params,
                [this.findSearchField]: filter
              }
            }
            if (sortField) {
              params = {
                ...params,
                sort: sortField,
                [this.sortTypeField]: sortOrder
                // "sort-type": sortOrder
                // ...filters,
                // sort: sorters
              } // set query params
            }

            if (select) {
              params = {
                ...params,
                select
              }
            }
            let dataUrl = ''
            if (this.findUrl) {
              dataUrl = this.findUrl
            } else {
              dataUrl = this.dataUrl
            }
            try {
              const data = await this.$axios.get(`${dataUrl}`, { params })
              records = data.data ? data.data[this.findDataFieldResult] : []
              totalRecords = data.data ? data.data[this.findRecordsCount] : 0
              return { status: 200, data: { records, totalRecords } }
            } catch (e) {
              return { status: e.response.status, error: e.toString() }
            }
          } else {
            return { status: 500, error: '' }
          }
        },
        findOne: async (id) => {
          if (this.dataUrl) {
            try {
              const { data } = await this.$axios.get(`${this.dataUrl}/${id}`)
              return { status: 200, data }
            } catch (e) {
              return { status: e.response.status, error: e.toString() }
            }
          } else {
            return { status: 500, error: '' }
          }
        },
        export: null
      },
      vbtn: {
        // v-btn Component
        back: {
          icon: 'reply',
          label: '',
          props: {}
        },
        filter: {
          icon: 'magnify',
          label: '',
          icon2: 'keyboard_arrow_up',
          props: { class: 'is-primary' },
          placeholder: 'Search...'
        },
        reload: {
          icon: 'reload',
          label: '',
          props: {},
          tooltip: 'Reload data',
          show: true
        },
        create: {
          icon: 'plus',
          label: '',
          props: {},
          tooltip: 'Add data',
          show: true
        },
        close: {
          icon: 'close',
          label: 'Close',
          props: {}
        },
        delete: {
          icon: 'delete',
          label: '',
          props: {},
          tooltip: 'Delete data',
          show: false
        },
        update: {
          icon: 'content-save',
          label: 'Save',
          props: {},
          show: true
        },
        clear: {
          icon: 'selection-off',
          label: '',
          props: {
            class: 'table-buttons',
            outlined: true,
            rounded: true
          },
          tooltip: 'Clear selection',
          show: true,
          type: 'is-danger is-light'
        }
      },
      vicon: {
        // v-icon Component
        edit: {
          name: 'pencil',
          props: { small: true, class: 'mr-1' },
          show: true
        },
        save: {
          name: 'mdi-content-save',
          props: { small: true, class: 'mr-1' }
        },
        cancel: { name: 'mdi-cancel', props: { small: true, class: 'mr-1' } },
        delete: {
          name: 'delete',
          props: { small: true, class: 'is-danger mr-1' },
          show: true
        }
      }
    }
  },
  computed: {
    currentLocale() {
      return this.locale
    }
  },
  watch: {
    selectedRecord(value) {
      if (!this.selectable) {
        this.selectedRecord = null
      } else {
        this.$emit('item-selected', value)
      }
    },
    selected(value) {
      this.selectedRecord = value
    },
    filterText(value) {
      if (!value || value === '') this.$emit('clearSearch')
    }
  },
  created() {
    i18n.locale = this.locale
    this.showFilter = this.showSearchFilter
    this.updateButtonsText()
  },
  methods: {
    emitCtxMenuEvent(data, evt) {
      this.$emit('contextmenu', evt, data)
    },
    tr(key) {
      return i18n.t(key)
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
    },
    dragstart(payload) {
      this.$emit('dragStart', payload)
      this.draggingRowIndex = payload.index
      payload.event.dataTransfer.effectAllowed = this.dragEffect
    },
    dragover(payload) {
      payload.event.dataTransfer.dropEffect = this.dragEffect
      payload.event.target.closest('tr').classList.add('is-dragging')
      payload.event.preventDefault()
    },
    dragleave(payload) {
      payload.event.target.closest('tr').classList.remove('is-dragging')
      payload.event.preventDefault()
    },
    onDrop(payload) {
      payload.event.target.closest('tr').classList.remove('is-dragging')
      // if (this.dragEffect === "move") {
      //   const temp = Object.assign({}, this.records[payload.index]);
      //   Object.assign(
      //     this.records[payload.index],
      //     this.records[this.draggingRowIndex]
      //   );
      //   Object.assign(this.records[this.draggingRowIndex], temp);
      // }
      this.$emit('onDrop', {
        draggIndex: this.draggingRowIndex,
        event: payload.event,
        index: payload.index,
        row: payload.row
      })
    },
    onFilter() {
      this.$emit('filter', this.filterText)
    },
    emitFilterForm(value) {
      this.$emit('emit-filter-form', value)
    },
    onSort(field, order) {
      this.field = field
      if (order === 'asc') {
        this.order = 'desc'
      } else {
        this.order = 'asc'
      }
    }
  }
}
</script>
