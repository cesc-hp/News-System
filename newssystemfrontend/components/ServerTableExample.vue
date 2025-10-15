<template>
  <card-component
    class="table-container no-footer"
    :icon="headerIcon"
    :title="title || $attrs.title"
    :title-class="titleClass"
    :subtitle="subtitle"
    :subtitle-class="subtitleClass"
    :is-in-modal="false"
  >
    <template slot="header-extra-content">
      <!-- Header extra content -->
      <slot name="header-extra-content"></slot>
    </template>
    <b-modal
      :active.sync="showForm"
      has-modal-card
      :can-cancel="['escape', 'x']"
    >
      <ValidationObserver v-slot="{ handleSubmit }">
        <form novalidate @submit.prevent="handleSubmit(formSave)">
          <card-component
            icon="account-circle"
            :title="modalTitle"
            :title-class="modalTitleClass"
            :subtitle="modalSubtitle"
            :subtitle-class="modalSubtitleClass"
            :is-in-modal="true"
            :modal-width="modalWidth"
          >
            <!-- <b-button
                v-if="vbtn.delete.show"
                v-bind="vbtn.delete.props"
                :disabled="isLoadingElement"
                @click="formDelete"
              >
                <b-icon :icon="vbtn.delete.icon" size="is-small" />
                {{ vbtn.delete.label }}
              </b-button>-->
            <template v-for="(item, i) in form">
              <div
                v-if="!_isHidden(item.hidden)"
                :key="i"
                class="column"
                v-bind="item['field-wrapper']"
              >
                <component
                  :is="item.type"
                  v-model="item.value"
                  v-bind="item['field-input']"
                  :disabled="
                    item.readonly || item.disabled || _isReadOnly(item.readonly)
                  "
                  :locale="currentLocale"
                  v-on="item.events"
                />
              </div>
            </template>
            <template slot="footer" class="columns">
              <b-field
                class="column"
                grouped
                position="is-right"
                style="padding: 0"
              >
                <div class="control">
                  <b-button
                    type="is-primary"
                    v-bind="vbtn.update.props"
                    :disabled="isLoadingElement"
                    native-type="submit"
                    style="margin-left: 0.5rem"
                  >
                    <b-icon :icon="vbtn.update.icon" size="is-small" />
                    <span>{{ vbtn.update.label }}</span>
                  </b-button>
                  <b-button
                    type="is-light is-primary"
                    v-bind="vbtn.close.props"
                    :disabled="isLoadingElement"
                    @click="formClose"
                  >
                    <b-icon :icon="vbtn.close.icon" size="is-small" />
                    <span>{{ vbtn.close.label }}</span>
                  </b-button>
                </div>
              </b-field>
            </template>
          </card-component>
        </form>
      </ValidationObserver>
    </b-modal>
    <div class="container" style="margin: 0px; max-width: 100%">
      <div class="card-toolbar columns is-flex is-vcentered is-multiline">
        <div class="column">
          <b-tooltip :label="vbtn.create.tooltip" :type="vbtn.create.type">
            <b-button
              v-if="vbtn.create.show"
              v-bind="vbtn.create.props"
              :type="vbtn.create.type"
              @click.stop="formOpen(null)"
            >
              <b-icon :icon="vbtn.create.icon" size="is-small" />
              {{ vbtn.create.label }}
            </b-button>
          </b-tooltip>
          <!-- Header extra buttons -->
          <slot name="extra-header-buttons" />
        </div>

        <div class="column is-inline-flex">
          <b-tooltip :label="vbtn.reload.tooltip">
            <b-button
              v-if="vbtn.reload.show"
              v-bind="vbtn.reload.props"
              :type="vbtn.reload.type"
              @click="onFilter"
            >
              <b-icon :icon="vbtn.reload.icon" size="is-small" />
              {{ vbtn.reload.label }}
            </b-button>
          </b-tooltip>
          <!-- Header extra buttons -->
          <slot name="right-extra-header-content" />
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
      ref="crudtable"
      :data="records"
      :draggable="vtable.draggable"
      :header-checkable="vtable.headerCheckable"
      :checked-rows.sync="vtable.checkedRows"
      :checkable="vtable.checkable"
      :focusable="vtable.focusable"
      :is-row-checkable="isRowChekable"
      :loading="isLoading"
      :paginated="paginated"
      :pagination-simple="isPaginationSimple"
      :backend-pagination="backendPagination"
      :total="totalRecords"
      :per-page="pagination.itemsPerPage"
      :striped="true"
      :hoverable="true"
      scrollable
      :card-layout="vtable.cardLayout"
      :sort-multiple="vtable['multi-sort']"
      backend-sorting
      :current-page="pagination.page"
      :default-sort="[pageDefaults.sortField, pageDefaults.sortOrder]"
      :sticky-header="stickyHeaders"
      :row-class="rowClass"
      :selected.sync="selectedRecord"
      @dragstart="dragstart"
      @dragover="dragover"
      @dragleave="dragleave"
      @drop="onDrop"
      @page-change="onTable"
      @sort="onSort"
      @contextmenu="emitCtxMenuEvent"
    >
      <b-table-column
        v-for="(header, index) in vtable.headers"
        :key="header.value + index"
        :header-class="header.class"
        :cell-class="header"
        :label="header.text"
        :field="header.value"
        :custom-key="header.text ? header.text : header.value + index"
        :sortable="header.sortable"
      >
        <template #header="{ column }">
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
                v-if="header.value !== '' && header.filter.useFilter === true"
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
            <template v-if="header.action">
              <b-tooltip
                v-if="vicon.edit.show"
                :label="vicon.edit.tooltip.label"
                :position="vicon.edit.tooltip.position"
                :type="vicon.edit.tooltip.type"
              >
                <b-button
                  v-if="vicon.edit.show"
                  :icon-left="vicon.edit.name"
                  :disabled="isLoading"
                  :type="vicon.edit.type"
                  :rounded="vicon.roundedButtons"
                  :class="vicon.class"
                  :size="vicon.size"
                  @click.stop="formOpen(props.row[idName])"
                ></b-button>
              </b-tooltip>
              <b-tooltip
                v-if="vicon.delete.show"
                :label="vicon.delete.tooltip.label"
                :position="vicon.delete.tooltip.position"
                :type="vicon.delete.tooltip.type"
              >
                <b-button
                  v-if="vicon.delete.show"
                  :icon-left="vicon.delete.name"
                  :disabled="isLoading"
                  :type="vicon.delete.type"
                  :rounded="vicon.roundedButtons"
                  :class="vicon.class"
                  :size="vicon.size"
                  @click.stop="deleteRecord(props.row[idName])"
                ></b-button>
              </b-tooltip>
              <!-- Extra row buttons -->
              <slot name="extra-row-buttons" :record="props.row" />
            </template>
          </span>
          <span v-else>
            <template v-if="header.render">
              <component
                :is="header.render.type"
                v-bind="{
                  ...header.render.props,
                  value: header.render.rendervalue
                    ? header.render.rendervalue(
                        props.row[header.value],
                        props.row
                      )
                    : props.row[header.value]
                }"
                v-if="!header.custom"
                v-on="header.render.events"
              />
              <component
                :is="header.render.type"
                v-bind="{
                  ...header.render.props,
                  value: header.render.rendervalue
                    ? header.render.rendervalue(props.row)
                    : props.row
                }"
                v-else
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

      <template v-if="vtable.footer === true" #footer>
        <th
          v-for="(header, index) in vtable.headers"
          :key="header.value + index"
          :class="header.class"
        >
          <div
            class="th-wrap is-clickable"
            @click="onSort(header.value, order)"
          >
            <div class="columns">
              <div class="column pt-4">
                {{ header.text }}
              </div>
              <div
                v-if="field === header.value"
                class="column is-narrow pt-4 pr-0"
              >
                <span v-if="order === 'asc'">
                  <b-icon type="is-info" icon="arrow-down" size="is-small">
                  </b-icon>
                </span>
                <span v-else>
                  <b-icon type="is-info" icon="arrow-up" size="is-small">
                  </b-icon>
                </span>
              </div>
              <div class="column is-narrow">
                <div
                  v-if="header.value !== '' && header.filter.useFilter === true"
                  @click.stop="emitFilterForm(header.value)"
                >
                  <b-icon
                    icon="filter"
                    class="pt-4 m-0"
                    type="is-primary"
                    size="is-small"
                  />
                </div>
              </div>
            </div>
          </div>
        </th>
      </template>
      <!-- </template> -->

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

      <!-- Per page -->
      <template slot="bottom-left">
        <div id="pagination" class="per-page">
          <b-field grouped group-multiline>
            <p class="control">
              <label class="label">{{ tr('showItemsMssg') }}</label>
            </p>

            <b-select
              v-model="pagination.itemsPerPage"
              @input="onItemPerPageChange"
            >
              <option
                v-for="option in vtable.footerProps.itemsPerPageOptions"
                :key="option"
                :value="option"
              >
                {{ option }}
              </option>
            </b-select>

            <p class="control">
              <label class="label">{{ tr('itemsMssg') }}</label>
            </p>
          </b-field>
        </div>
        <div class="pagination__info">
          <span>{{ paginationInfo }}</span>
        </div>
      </template>
    </b-table>
    <!-- Extra content -->
    <slot name="extra-content" />
  </card-component>
</template>

<script>
import { ValidationObserver } from 'vee-validate'
import cellViewMixin from '@/mixins/cellViewMixin'
import eventsErrorCheckMixin from '@/mixins/eventsErrorCheckMixin'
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
  name: 'ServerTableExample',
  components: {
    ValidationObserver
  },
  mixins: [cellViewMixin, eventsErrorCheckMixin],
  props: {
    title: {
      type: String,
      default: 'Table Component'
    },
    // The URL to conect to the API end-point
    dataUrl: {
      type: String,
      default: null
    },
    // The modal width
    modalWidth: {
      type: Number,
      default: 400
    },
    // Show a sticky table header
    stickyHeaders: {
      type: Boolean,
      default: true
    },
    rowClass: { type: Function, default: undefined },
    isRowChekable: { type: Function, default: () => true },
    selectedSyncActive: {
      type: Boolean,
      default: false
    },
    notify: {
      type: Boolean,
      default: true
    },
    selected: {
      type: Object,
      default: null
    },
    selectable: {
      type: Boolean,
      default: false
    },
    // To check events errors with eventsErrorCheckMixin
    eventConstants: {
      type: Object,
      default: () => {
        return {
          performEventErrorCheck: false,
          sortEvents: true,
          eventTitle: 'eventNameText',
          eventDescription: 'eventDescriptionText',
          eventInitialDate: 'eventStart',
          eventEndDate: 'eventEnd',
          eventDuration: 'eventDuration'
        }
      }
    },
    // Locale string {en, es ...} for display language on component
    locale: {
      type: String,
      default: 'en'
    }
  },
  data() {
    return {
      order: 'asc',
      field: '-1',
      columnCount: 0,
      isLoading: false,
      isLoadingElement: false,
      paginated: false,
      backendPagination: false,
      // checkedRows: [],
      records: [],
      totalRecords: 0,
      showFilter: true, // show/hide
      showForm: false,
      validFilter: true, // form validation
      validForm: true,
      editingRow: null, // for row editing... null or row object
      cursor: '', // infinite scroll cursor
      selectedId: null, //  selected record Id
      selectedRecord: this.selected,
      draggingRowIndex: null, // row index selected for drag action start
      // Private Properties Do Not Override - End

      // VARIATION - Start Vuetify 2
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
          props: {
            class: 'table-buttons',
            outlined: true,
            rounded: true
          },
          tooltip: 'Reload data',
          show: true,
          type: 'is-primary is-light'
        },
        create: {
          icon: 'plus',
          label: '',
          props: {
            class: 'table-buttons',
            outlined: true,
            rounded: true
          },
          tooltip: 'Add data',
          show: true,
          type: 'is-info'
        },
        export: {
          icon: 'print',
          label: '',
          props: {}
        },
        close: {
          icon: 'close',
          label: 'Close',
          props: {
            outlined: true
          }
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
        more: {
          icon: '',
          label: 'Load More',
          props: null,
          wrapper: {
            style: {
              display: 'flex',
              'justify-content': 'center'
            }
          }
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
      },
      vtoolbar: {
        height: 48,
        dark: false,
        light: true,
        color: 'undefined',
        flat: true
      }, // v-toolbar Component
      vform: {
        // v-form Component for filter
        class: 'grey lighten-3 pa-2',
        style: { overflow: 'auto' },
        'lazy-validation': true
      },
      vformCrud: {
        // v-form Component for CRUD
        class: 'grey lighten-3 pa-2',
        style: { overflow: 'auto' },
        'lazy-validation': true
      },
      vtable: {
        // props
        headers: [],
        footer: false,
        footerProps: {
          itemsPerPageOptions: [2, 5, 10, 25, 50, 100]
        },
        dense: true,
        'multi-sort': false,
        'fixed-header': true,
        draggable: false,
        headerCheckable: true,
        checkable: false,
        checkedRows: [],
        focusable: false,
        selectedRow: {},
        dark: false,
        light: true,
        'hide-default-header': false,
        height: 'calc(100vh - 200px)',
        cardLayout: false,
        dragEffect: 'move'
      },
      // VARIATION - End Vuetify2

      // depends on UI Framework
      pagination: {
        // VARIATION - Start Vuetify2
        page: 1,
        itemsPerPage: 5,
        sortField: '',
        sortOrder: ''
        // totalItems: 0 // completely useless at the moment
        // VARIATION - End Vuetify2
      },
      // sorters: {
      //   // Not Used In Vuetify
      // },
      pageDefaults: {
        // page options
        // VARIATION - Start Vuetify2
        start: 1,
        itemsPerPage: 5,
        sortField: '',
        sortOrder: '',
        select: ''
        // VARIATION - End Vuetify2
      },
      // sortDefaults: {
      //   // Not Used In Vuetify
      // },
      createUrl: '',
      updateUrl: '',
      findUrl: '',
      findOneUrl: '',
      findDataFieldResult: 'results',
      findRecordsCount: '',
      findSearchField: '',
      sortTypeField: '',
      sortFieldName: '',
      sortWithSign: true,
      paginationPageField: '',
      paginationLengthField: '',
      idName: 'id',
      includeIdNameUpdate: true,
      infinite: false, // either paged or infinite scroll
      inline: { create: false, update: false, delete: true }, // inline functionality
      // title: "",
      titleClass: '',
      modalTitle: '',
      modalTitleClass: '',
      headerIcon: null,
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
          if (dataUrl) {
            try {
              const content = payload.record
              const { data } = await this.$axios.put(`${dataUrl}`, content)
              this.vtable.checkedRows = []
              this.vtable.selectedRow = {}
              return { status: 200, data }
            } catch (e) {
              this.vtable.checkedRows = []
              this.vtable.selectedRow = {}
              return { status: e.response.status, error: e.toString() }
            }
          } else {
            this.vtable.checkedRows = []
            this.vtable.selectedRow = {}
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
            this.vtable.checkedRows = []
            this.vtable.selectedRow = {}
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
              if (this.sortWithSign) {
                params = {
                  ...params,
                  [this.sortFieldName]:
                    sortOrder === 'asc' ? sortField : '-' + sortField
                }
              } else {
                params = {
                  ...params,
                  [this.sortFieldName]: sortField,
                  [this.sortTypeField]: sortOrder
                  // "sort-type": sortOrder
                  // ...filters,
                  // sort: sorters
                } // set query params
              }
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
          } else if (this.notify) {
            return { status: 500, error: '' }
          } else {
            this.isLoading = false
          }
        },
        findOne: async (id) => {
          let dataUrl = ''
          this.vtable.checkedRows = []
          this.vtable.selectedRow = {}
          if (this.findOneUrl) {
            dataUrl = this.findOneUrl
          } else {
            dataUrl = this.dataUrl
          }
          if (dataUrl) {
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
      }
    }
  },
  computed: {
    isPaginationSimple() {
      return this.cellView
    },
    firstItem() {
      const firstItem =
        this.pagination.page * this.pagination.itemsPerPage -
        this.pagination.itemsPerPage +
        1
      return firstItem >= 0 ? firstItem : 0
    },
    paginationInfo() {
      if (this.pagination.itemsPerPage === 1)
        return `${this.firstItem}/${this.totalRecords}`

      return `${this.firstItem}-${Math.min(
        this.pagination.page * this.pagination.itemsPerPage,
        this.totalRecords
      )} / ${this.totalRecords}`
    },
    currentLocale() {
      return this.locale
    }
  },
  watch: {
    dataUrl(value) {
      if (value && value !== '') this.onFilter()
    },
    'vtable.checkedRows'(value) {
      this.$nuxt.$emit('checkedRows', value)
    },
    'vtable.selectedRow'(value) {
      this.$nuxt.$emit('selectedRow', value)
    },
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
      if (!value || value === '') {
        this.$emit('clearSearch')
        if (this.dataUrl && this.dataUrl !== '') this.onFilter()
      }
    }
  },
  created() {
    i18n.locale = this.locale
    this.updateButtonsText()
    this.ready = true

    this.idName = this.$attrs.idName || 'id'
    this.includeIdNameUpdate = !(this.$attrs.includeIdNameUpdate === 'false')
    this.createUrl = this.$attrs.createUrl || ''
    this.updateUrl = this.$attrs.updateUrl || ''
    this.findUrl = this.$attrs.findUrl || ''
    this.findOneUrl = this.$attrs.findOneUrl || ''
    this.findDataFieldResult = this.$attrs.findDataFieldResult || 'results'
    this.findRecordsCount = this.$attrs.findRecordsCount || 'records'
    this.findSearchField = this.$attrs.findSearchField || 'searchText'
    this.sortTypeField = this.$attrs.sortTypeField || 'sortType'
    this.sortFieldName = this.$attrs.sortFieldName || 'sorts'
    this.paginationPageField = this.$attrs.paginationPageField || 'page'
    this.paginationLengthField = this.$attrs.paginationLengthField || 'pageSize'
    this.infinite = !!this.$attrs.infinite // default false
    this.sortWithSign = !this.$attrs.sortWithoutSign // default false
    this.titleClass = this.$attrs.titleClass || 'is-size-5'
    this.modalTitle = this.$attrs.modalTitle || ''
    this.modalTitleClass = this.$attrs.modalTitleClass || 'is-size-5'
    this.modalSubtitleClass = this.$attrs.modalSubtitleClass || 'is-size-6'
    this.subtitleClass = this.$attrs.subtitleClass || 'is-size-6'
    this.headerIcon = this.$attrs.headerIcon || null
    this.showFilter = !(this.$attrs.showFilter === 'false')

    // VARIATION Start Vuetify2
    this.vicon = Object.assign(this.vicon, this.$attrs.vicon || {})
    this.vbtn = Object.assign(this.vbtn, this.$attrs.vbtn || {})
    this.vform = Object.assign(this.vform, this.$attrs.vform || {})
    this.vformCrud = Object.assign(this.vformCrud, this.$attrs.vformCrud || {})
    this.vtoolbar = Object.assign(this.vtoolbar, this.$attrs.vtoolbar || {})
    this.vtable = Object.assign(this.vtable, this.$attrs.vtable || {})

    // this.sorters = Object.assign(this.sorters, this.$attrs.sorters || {})
    // this.sortDefaults = Object.assign(
    //   this.sortDefaults,
    //   this.$attrs.sortDefaults || {}
    // )
    this.pageDefaults = Object.assign(
      this.pageDefaults,
      this.$attrs.pageDefaults || {}
    )
    this.pagination = {
      ...this.pagination,
      page: this.pageDefaults.start,
      itemsPerPage: this.pageDefaults.itemsPerPage,
      sortField: this.pageDefaults.sortField,
      sortOrder: this.pageDefaults.sortOrder
      // sortBy: this.pageDefaults.sortBy,
      // sortDesc: this.pageDefaults.sortDesc
    }
    if (this.infinite) this.cursor = this.pageDefaults.start
    // VARIATION End Vuetify2

    this.crud = Object.assign(this.crud, this.$attrs.crud || {})
    this.filters = this.$attrs.filters || null
    this.inline = Object.assign(this.inline, this.$attrs.inline || {})
    this.form = this.$attrs.form || null

    this.created =
      this.$attrs.created ||
      (async ({ data }) => {
        // TBD realtime updates
        this.filters = this.$attrs.filters || null
        this.pagination.page = this.pageDefaults.start
        // this.pagination.itemsPerPage: this.pageDefaults.itemsPerPage - remain
        this.pagination.sortField = this.pageDefaults.sortField
        this.pagination.sortOrder = this.pageDefaults.sortOrder
        // this.pagination.sortBy = this.pageDefaults.sortBy
        // this.pagination.sortDesc = this.pageDefaults.sortDesc
        await this.getRecords({ mode: 'created' })
        // }
      })
    this.updated =
      this.$attrs.updated ||
      (async ({ data }) => {
        // also handles real-time updates
        const idx = this.records.findIndex(
          (rec) => rec[this.idName] === data[this.idName]
        )
        if (idx !== -1) {
          for (const key in this.records[idx]) {
            if (key !== this.idName && data[key]) {
              this.records[idx][key] = data[key]
            }
          }
        } else {
          await this.getRecords({ mode: 'created' })
        }
      })
    this.deleted =
      this.$attrs.deleted ||
      (async (id) => {
        // TBD realtime updates
        this.filters = this.$attrs.filters || null
        //   let lastPage = Math.ceil(this.totalRecords / this.pagination.itemsPerPage)
        //   if (this.totalRecords % this.pagination.itemsPerPage === 1) lastPage -= 1
        //   if (this.pagination.page > lastPage) this.pagination.page = lastPage
        this.pagination.page = this.pageDefaults.start
        // this.pagination.itemsPerPage: this.pageDefaults.itemsPerPage - remain
        this.pagination.sortField = this.pageDefaults.sortField
        this.pagination.sortOrder = this.pageDefaults.sortOrder
        // this.pagination.sortBy = this.pageDefaults.sortBy
        // this.pagination.sortDesc = this.pageDefaults.sortDesc
        await this.getRecords({ mode: 'deleted' })
      })

    // notifications
    this.notifyCreate =
      this.$attrs.notifyCreate ||
      (({ status, error }) => {
        if (status === 200 || status === 201)
          this.$buefy.toast.open({
            message: i18n.t('createMssg'),
            type: 'is-success'
          })
        else
          this.$buefy.toast.open({
            message: i18n.t('errorMssg', {
              action: 'Create',
              error: error.toString()
            }),
            type: 'is-danger',
            duration: 5000
          })
      })
    this.notifyUpdate =
      this.$attrs.notifyUpdate ||
      (({ status, error }) => {
        if (status === 200 || status === 201)
          this.$buefy.toast.open({
            message: i18n.t('updateMssg'),
            type: 'is-success'
          })
        else
          this.$buefy.toast.open({
            message: i18n.t('errorMssg', {
              action: 'Update',
              error: error.toString()
            }),
            type: 'is-danger',
            duration: 5000
          })
      })
    this.notifyDelete =
      this.$attrs.notifyDelete ||
      (({ status, error }) => {
        if (status === 200 || status === 201)
          this.$buefy.toast.open({
            message: i18n.t('deleteMssg'),
            type: 'is-success'
          })
        else
          this.$buefy.toast.open({
            message: i18n.t('errorMssg', {
              action: 'Delete',
              error: error.toString()
            }),
            type: 'is-danger',
            duration: 5000
          })
      })
    this.notifyExport =
      this.$attrs.notifyExport ||
      (({ status, error }) => {
        if (!(status === 200 || status === 201))
          this.$buefy.toast.open({
            message: i18n.t('errorMssg', {
              action: 'Export',
              error: error.toString()
            }),
            type: 'is-danger',
            duration: 5000
          })
      })
    this.notifyFind =
      this.$attrs.notifyFind ||
      (({ status, error }) => {
        if (!(status === 200 || status === 201))
          this.$buefy.toast.open({
            message: i18n.t('errorMssg', {
              action: 'Find',
              error: error.toString()
            }),
            type: 'is-danger',
            duration: 5000
          })
      })
    this.notifyFindOne =
      this.$attrs.notifyFindOne ||
      (({ status, error }) => {
        if (!(status === 200 || status === 201))
          this.$buefy.toast.open({
            message: i18n.t('errorMssg', {
              action: 'FindOne',
              error: error.toString()
            }),
            type: 'is-danger',
            duration: 5000
          })
      })

    // confirmations - do this part after getting inline status
    this.confirmCreate =
      this.$attrs.confirmCreate ||
      (() => (this.inline.create ? confirm('Confirm') : true)) // default only confirm if inline create
    this.confirmUpdate = this.$attrs.confirmUpdate || (() => true) // default always no need confirmation
    this.confirmDelete =
      this.$attrs.confirmDelete ||
      (() => {
        return new Promise((resolve) => {
          this.$buefy.dialog.confirm({
            message: i18n.t('confirmMssg'),
            type: 'is-danger',
            cancelText: i18n.t('cancelButton'),
            confirmText: i18n.t('deleteButton'),
            onCancel: () => resolve(false),
            onConfirm: () => resolve(true)
          })
        })
      }) // default always need confirmation
    // non-ui reactive data - END
  },
  mounted() {
    if (this.dataUrl) {
      this.onFilter()
    }
    this.$watch(
      () => this.$refs.crudtable.newColumns,
      (value) => {
        if (this.pagination.sortField) {
          const orderCol = value.filter((column) => {
            return column.field === this.pagination.sortField
          })[0]
          if (orderCol) {
            this.$refs.crudtable.currentSortColumn = orderCol
            this.$refs.crudtable.isAsc = this.pagination.sortOrder === 'asc'
          }
        }
        this.columnCount = value.length
      }
    )
  },
  methods: {
    // mode - (user action): created, deleted, filter-paged, filter-infinite
    //      - (page, sort events & initial load): pagination, load-more (for subsequent infinite scroll loads)
    async getRecords({ mode }) {
      // VARIATION Start - Vuetify2
      if (this.infinite) {
        if (mode === 'load-more') this.pagination.page = this.cursor
        // load more, this does not fire pagination event
        else if (
          mode === 'filter-infinite' ||
          mode === 'created' ||
          mode === 'deleted'
        )
          this.pagination.page = this.pageDefaults.start
        else if (
          mode === 'pagination' &&
          this.pagination.page === this.pageDefaults.start
        ) {
          // console.log('ok')
        } else return
      }
      // const filters = {}
      // for (const key in this.filters) {
      //   const value = this.filters[key].value
      //   if (value) filters[key] = value
      // }
      // let sorters = ''
      // const { sortField = '', sortOrder = '' } = this.pagination
      // for (const index in sortBy) {
      //   if (sortDesc[index] !== undefined) {
      //     if (sorters) sorters += ';'
      //     sorters += `${sortBy[index]},${sortDesc[index] ? 'desc' : 'asc'}`
      //   }
      // }
      // VARIATION End - Vuetify2

      const payload = {
        parentId: this.parentId,
        pagination: this.pagination,
        filter: this.filterText
        // filters,
        // sorters
      }
      this.isLoading = true
      // console.log('getRecords', mode, this.pagination, filters, sorters)
      const {
        status = 500,
        data = null,
        error = null
      } = await this.crud.find(payload) // pagination returns for infinite scroll
      if (status === 200) {
        const { records, totalRecords = 0, cursor = '' } = data
        this.cursor = cursor

        if (this.infinite && this.pagination.page !== this.pageDefaults.start) {
          this.totalRecords += records.length
          this.records = this.records.concat(records)
        } else {
          this.totalRecords = totalRecords
          // if (totalRecords > this.pagination.itemsPerPage) {
          this.paginated = true
          this.backendPagination = true
          // } else {
          //   this.paginated = false
          //   this.backendPagination = false
          // }
          this.records = records
        }
        // TBD - reset and find?
        // if (totalRecords > 0 && records.length === 0) {
        //   page = Math.ceil(totalRecords / pagination.itemsPerPage) need to reload page...
        // }
      }
      this.notifyFind({ status, error })
      this.isLoading = false
    },
    async getRecord(id) {
      this.isLoadingElement = true
      const {
        status = 500,
        data = null,
        error = null
      } = await this.crud.findOne(id)
      // console.log(status, data, error)
      if (status === 200 && data) {
        for (const key in this.form) {
          this.form[key].value = this.form[key].render
            ? this.form[key].render(data[key])
            : data[key]
        }
      }
      this.notifyFindOne({ status, error })
      this.isLoadingElement = false
    },
    async updateRecord({ record }) {
      if (!this.confirmUpdate()) return
      this.isLoading = true
      // eslint-disable-next-line
      const {
        status = 500,
        data = null,
        error = null
      } = await this.crud.update({ record })
      this.isLoading = false
      if (status === 200) {
        await this.updated({ data })
      }
      this.notifyUpdate({ status, error })
    },
    async createRecord({ record, parentId }) {
      if (!this.confirmCreate()) return
      this.isLoading = true
      // eslint-disable-next-line
      const {
        status = 500,
        data = null,
        error = null
      } = await this.crud.create({ record, parentId })
      this.isLoading = false
      if (status === 201) {
        await this.created({ data })
      }
      this.notifyCreate({ status, error })
    },
    async deleteRecord(id) {
      const confirm = await this.confirmDelete()
      if (!confirm) return
      this.isLoading = true
      const {
        status = 500,
        // eslint-disable-next-line no-unused-vars
        data = null,
        error = null
      } = await this.crud.delete(id)
      if (status === 200) {
        await this.deleted(id)
      }
      this.isLoading = false
      this.notifyDelete({ status, error })
    },
    async exportRecords() {
      this.isLoading = true

      // VARIATION Start - Vuetify2
      const filters = {}
      for (const key in this.filters) {
        const value = this.filters[key].value
        if (value) filters[key] = value
      }
      // VARIATION End - Vuetify2

      const payload = {
        parentId: this.parentId,
        pagination: this.pagination, // not used
        filters,
        sorters: ''
      }
      this.isLoading = true
      const { status = 500, error = null } = await this.crud.export(payload)
      this.notifyExport({ status, error })
      this.isLoading = false
    },
    formClose() {
      this.showForm = false
      // Fire an event to the parent when the form is closed
      this.$emit('form-close')
    },
    async formOpen(id) {
      // Fire an event to the parent before the form will open
      this.$emit('before-form-open', this.form)
      this.selectedId = id
      if (id) {
        this.modalSubtitle = this.tr('edit')
        await this.getRecord(id) // update
      } else {
        this.modalTitle = this.$attrs.modalTitle
        this.modalSubtitle = this.tr('add')
        // create - set initial data
        this.editingRow = null
        for (const key in this.form) {
          this.form[key].value = this.$attrs.form[key].default || ''
        }
      }
      this.showForm = true
      // Fire an event to the parent before when the form is open
      this.$emit('form-open', this.form)
    },
    async formSave(e) {
      const record = {}
      const id = this.selectedId
      for (const key in this.form) {
        if (key !== this.idName)
          record[key] = this.form[key].save
            ? this.form[key].save(this.form[key].value)
            : this.form[key].value // ignore id, get from selectedId
      }
      if (id) {
        if (this.includeIdNameUpdate) {
          record[this.idName] = id
        }
        await this.updateRecord({ record })
      } else {
        await this.createRecord({ record, parentId: this.parentId })
      }
      this.formClose()
    },
    async formDelete(e) {
      const id = this.selectedId
      if (id) {
        await this.deleteRecord(id)
      }
      this.formClose()
    },
    async onItemPerPageChange(value) {
      this.pagination.itemsPerPage = value
      await this.onFilter()
    },
    async onFilter() {
      if (this.editingRow) this.editingRow = null
      this.totalRecords = 0
      this.records = []
      if (this.infinite) {
        // VARIATION Start Vuetify2
        this.pagination.page = this.pageDefaults.start // this does not fire off pagination event
        await this.getRecords({ mode: 'filter-infinite' }) // so need to call this after
        // VARIATION End Vuetify2
      } else {
        this.pagination = {
          // this fire off pagination event
          ...this.pagination,
          page: this.pageDefaults.start
        }
        await this.getRecords({ mode: 'filter-paged' })
      }
      // VARIATION End Vuetify2
    },
    // clearFilter () { this.$refs.searchForm.reset() }, // can do test code here too
    async onExport() {
      await this.exportRecords()
    },
    async onTable(page) {
      this.pagination.page = page
      await this.getRecords({ mode: 'pagination' })
    },
    async onSort(field, order) {
      this.field = field
      if (order === 'asc') {
        this.order = 'desc'
      } else {
        this.order = 'asc'
      }
      console.log('este es el field ' + field)
      console.log('este es el order ' + order)
      this.pagination.sortField = field
      this.pagination.sortOrder = order
      this.pagination.page = 1
      await this.getRecords({ mode: 'pagination' })
    },
    _isHidden(hidden) {
      return (
        (hidden === 'add' && !this.selectedId) ||
        (hidden === 'edit' && !!this.selectedId) ||
        hidden === 'all'
      )
    },
    _isReadOnly(readonly) {
      return (
        (readonly === 'add' && !this.selectedId) ||
        (readonly === 'edit' && !!this.selectedId) ||
        readonly === 'all'
      )
    },
    _isObject(obj) {
      return obj !== null && typeof obj === 'object'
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
      payload.event.dataTransfer.effectAllowed = this.vtable.dragEffect
    },
    dragover(payload) {
      payload.event.dataTransfer.dropEffect = this.vtable.dragEffect
      payload.event.target.closest('tr').classList.add('is-dragging')
      payload.event.preventDefault()
    },
    dragleave(payload) {
      payload.event.target.closest('tr').classList.remove('is-dragging')
      payload.event.preventDefault()
    },
    onDrop(payload) {
      payload.event.target.closest('tr').classList.remove('is-dragging')
      if (this.vtable.dragEffect === 'move') {
        const temp = Object.assign({}, this.records[payload.index])
        Object.assign(
          this.records[payload.index],
          this.records[this.draggingRowIndex]
        )
        Object.assign(this.records[this.draggingRowIndex], temp)
      }
      this.$emit('onDrop', {
        event: payload.event,
        index: payload.index,
        row: payload.row
      })
    },
    emitCtxMenuEvent(data, evt) {
      this.$emit('contextmenu', evt, data)
    },
    emitFilterForm(value) {
      this.$emit('emit-filter-form', value)
    }
  }
}
</script>

<style lang="scss">
.b-table .table-wrapper.has-sticky-header tr:first-child th {
  background-color: transparent;
}
.b-table .table th .th-wrap {
  display: contents;
}
</style>
