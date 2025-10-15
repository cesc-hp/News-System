<template>
  <card-menu
    :title="$t('cardTitle')"
    card-title-class="is-size-5"
    icon="account-multiple"
    custom-class="splitter-card"
    :locale="$i18n.locale"
    :items="items"
    :data-url="getBasePath"
    :item-fields-for-label="['names', 'lastNames']"
    :show-context-menu="true"
    context-menu-id="elements-context-menu"
    :is-loading="isLoading"
    :ctx-menu-options="[
      {
        icon: 'account-box-outline',
        id: 'add',
        name: $t('add', { element: $tc('emissor') })
      }
    ]"
    :ctx-menu-item-options="[
      {
        icon: 'account-box-outline',
        id: 'add',
        name: $t('add', { element: $tc('emissor') })
      },
      {
        icon: 'account-edit-outline',
        id: 'edit',
        name: $t('edit', { element: $tc('emissor') })
      },
      {
        icon: 'account-remove-outline',
        id: 'delete',
        name: $t('delete', { element: $tc('emissor') })
      }
    ]"
    :allow-drag="isDraggEnabled || dragEnabled"
    :before-render-items="loadItemIcon"
    @ctxOptionClicked="optionClicked"
    @itemSelected="itemSelected"
    @dragStart="transmitterDragged"
  >
    <template #card-header-extra-content>
      <side-bar-tools
        :reduced="!toolsOpen"
        :position="sidebarPos"
        :expand-on-hover="false"
        :right="true"
        :icon-only-if-reduced="true"
        side-bar-icon="format-list-checkbox"
        type="is-white"
        side-bar-icon-size="mdi-18px"
        class="fadeIn animated slow ml-5"
        @sidebar-reduced="
          (val) => {
            sidebarPos = val ? 'static' : 'absolute'
            toolsOpen = !val
          }
        "
      >
        <template #side-bar-contents>
          <b-menu-list>
            <b-menu-item icon="filter" @click.stop="showFilterForm">
              <template #label>
                <span>{{ $t('filter') }}</span>
                <span v-show="filtersCount > 0" class="filter-badge">{{
                  filtersCount
                }}</span>
              </template>
            </b-menu-item>
            <b-menu-item
              icon="account"
              :label="$t('add', { element: null })"
              @click.stop="
                optionClicked({ id: 'add', name: $t('add', { element: null }) })
              "
            ></b-menu-item>

            <b-menu-item
              v-show="selectedItem"
              icon="pencil"
              :label="$t('edit', { element: null })"
              @click.stop="
                () =>
                  optionClicked(
                    { id: 'edit', name: $t('edit', { element: null }) },
                    selectedItem
                  )
              "
            ></b-menu-item>

            <b-menu-item
              v-show="selectedItem"
              icon="trash-can-outline"
              :label="$t('delete', { element: null })"
              @click.stop="() => optionClicked({ id: 'delete' }, selectedItem)"
            ></b-menu-item>
          </b-menu-list>
        </template>
      </side-bar-tools>
      <!-- <b-tooltip
        :label="$t('filter')"
        type="is-primary"
        position="is-left"
        class="mr-2 my-2 filter-button"
      >
        <b-button
          type="is-primary is-light"
          icon-right="filter"
          outlined
          rounded
          class="table-buttons"
          @click.stop="showFilterForm"
        >
          <span v-show="filtersCount > 0" class="filter-badge">{{
            filtersCount
          }}</span>
        </b-button>
      </b-tooltip> -->
    </template>
  </card-menu>
</template>

<script>
import {
  TextComponent,
  AdvancedFilterComponent,
  SelectComponent,
  TagListComponent,
  UserAvatar,
  DynamicForm,
  CardMenu,
  CheckboxPicker,
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'
import personMixin from '@/mixins/personMixin.js'
import SideBarTools from '@/components/SideBarTools.vue'

export default {
  name: 'Transmitters',
  components: { CardMenu, SideBarTools },
  mixins: [personMixin, GenericFiltersMixin],
  props: {
    isDraggEnabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      items: [],
      form: {
        id: {
          type: null,
          'field-wrapper': { style: 'display: none' }
        },
        avatarStr: {
          type: UserAvatar,
          default: '',
          'field-wrapper': { class: 'is-6', style: 'display: inline-grid' },
          'field-input': {
            label: this.$t('avatar'),
            isUserName: false,
            placeholder: this.$t('placeholder', {
              key: this.$t('avatar').toLowerCase()
            }),
            isRequired: false,
            horizontal: false,
            expanded: true
          },
          save: (v) => v || ''
        },
        pictureStr: {
          type: UserAvatar,
          default: '',
          'field-wrapper': { class: 'is-6', style: 'display: inline-grid' },
          'field-input': {
            label: this.$t('picture'),
            isUserName: false,
            placeholder: this.$t('placeholder', {
              key: this.$t('picture').toLowerCase()
            }),
            isRequired: false,
            horizontal: false,
            expanded: true
          },
          save: (v) => v || ''
        },
        names: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('personNames'),
            isUserName: false,
            placeholder: this.$t('placeholder', {
              key: this.$t('personNames').toLowerCase()
            })
          }
        },
        lastNames: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('lastNames'),
            placeholder: this.$t('lastNamesPlaceholder')
          }
        },
        identityNumber: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('identityNumber'),
            controls: false,
            placeholder: this.$t('placeholder', {
              key: this.$t('identityNumber')
            }),
            customRule: this.idRule
          }
        },
        phone: {
          type: TagListComponent,
          default: [],
          render: (v) => (v ? v.split(',') : v),
          save: (v) => v.join(','),
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('phoneNumber'),
            placeholder: this.$t('placeholder', {
              key: this.$t('phoneNumber').toLowerCase()
            }),
            customRule: this.phoneRule
          }
        },
        address: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('address'),
            placeholder: this.$t('placeholder', {
              key: this.$t('address').toLowerCase()
            }),
            expanded: true
            // tooltip: {
            //   label:
            //     'Aqui se pone su dirección particular. Asi te tenemos localizado ;)',
            //   position: 'is-left',
            //   icon: 'help-circle-outline'
            // }
          }
        },
        user: {
          type: SelectComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('userName'),
            isRequired: false,
            isUserName: true,
            expanded: true,
            placeholder: this.$t('placeholder', {
              key: this.$t('userName').toLowerCase()
            }),
            optionId: 'userName',
            optionName: 'userName',
            optionItems: []
          }
        },
        personType: {
          type: CheckboxPicker,
          value: ['isEmissor'],
          default: ['isEmissor'],
          render: (v) => {
            return !v || v === '' || isNaN(v) ? (v = []) : v
          },
          save: (v) => {
            this.form.isJournalist.value = false
            this.form.isAnnouncer.value = false
            this.form.isEmissor.value = true

            if (v.includes('isJournalist')) this.form.isJournalist.value = true
            if (v.includes('isAnnouncer')) {
              this.form.isAnnouncer.value = true
            }
            if (v.includes('isEmissor')) this.form.isEmissor.value = true
          },
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('personType'),
            options: {
              isAnnouncer: this.$t('announcer'),
              isJournalist: this.$t('journalist'),
              isEmissor: this.$tc('emissor')
            }
          }
        },
        isJournalist: {
          type: null,
          default: false,
          render: (v) => {
            if (v && this.form.personType.value) {
              this.form.personType.value.push('isJournalist')
            }
          },
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {}
        },
        isEmissor: {
          type: null,
          default: false,
          render: (v) => {
            if (v && this.form.personType.value) {
              this.form.personType.value.push('isEmissor')
            }
          },
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {}
        },
        isAnnouncer: {
          type: null,
          default: false,
          render: (v) => {
            if (v && this.form.personType.value)
              this.form.personType.value.push('isAnnouncer')
          },
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {}
        },
        configurationId: {
          type: SelectComponent,
          default: 6,
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('readingSpeed'),
            isRequired: false,
            expanded: true,
            placeholder: this.$t('placeholder', {
              key: this.$t('readingSpeed').toLowerCase()
            }),
            optionId: 'id',
            optionName: 'key',
            optionItems: []
          }
        }
      },
      filterForm: {
        EmissorsFilter: {
          title: this.$t('cardTitle'),
          icon: 'account-multiple',
          form: {
            Names: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('names'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('names').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            LastNames: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('lastNames'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('value').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            User: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('userName'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('userName').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        InformFilter: {
          title: this.$t('personInform'),
          icon: 'newspaper-variant-outline',
          form: {
            IdentityNumber: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('identityNumber'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('identityNumber').toLowerCase()
                }),
                controls: false,
                showClearIcon: true,
                customRule: this.idRule
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            PhoneNumber: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('phoneNumber'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('phoneNumber').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Address: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('address'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('address').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        }
      },
      filters: '',
      filtersCount: 0,
      filtersConstants: {
        Names: 'names',
        LastNames: 'lastNames'
      },
      isLoading: false,
      toolsOpen: false,
      sidebarPos: 'static',
      selectedItem: null
    }
  },
  computed: {
    getBasePath() {
      return this.filters !== ''
        ? `/Person/Emissors?filters=Withoutpicture,${this.filters}`
        : `/Person/Emissors?filters=Withoutpicture`
    },
    personPath() {
      return `/Person`
    },
    dragEnabled() {
      return this.$store.state.selectedInfEvent !== null
    }
  },
  watch: {
    users(newVal) {
      this.form.user['field-input'].optionItems = newVal
    }
  },
  mounted() {
    this.form.identityNumber['field-input'].customRule = this.idRule
    this.form.phone['field-input'].customRule = this.phoneRule
    this.form.user['field-input'].optionItems = this.appUsers
  },
  methods: {
    async loadData() {
      this.isLoading = true
      this.selectedItem = null
      this.toolsOpen = false
      await this.$axios
        .get(this.getBasePath)
        .then((response) => {
          this.items = response.data.results
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError'),
            type: 'is-danger'
          })
          // eslint-disable-next-line no-console
          console.log(error)
        })
        .finally(() => (this.isLoading = false))
    },
    itemSelected(item) {
      this.selectedItem = item
    },
    showFilterForm() {
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: this.filterForm,
          isInModal: true,
          filterType: 'emissors',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardSubtitle: this.$t('filter'),
          cardTitle: this.$t('cardTitle'),
          enableAdvancedSearch: false,
          modalWidth: 550
        },
        events: {
          'filters-updated': this.updateFilters,
          'count-results': (queries) =>
            this.countResults(queries, this.getBasePath),
          'clear-filters': this.resetForm,
          'filters-count': (v) => (this.filtersCount = v)
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    updateFilters(queries) {
      this.queries = { ...this.queries, ...queries }
      this.filters = this.generateUrlFilters()
      // this.loadData()
    },
    resetForm() {
      Object.keys(this.form).forEach((key) => (this.form[key].value = null))
    },
    generateUrlFilters() {
      const array = []
      let str = ''
      str = this.urlFilters(this.queries, this.filtersConstants)
      array.push(str)

      return array.join(',')
    },
    optionClicked(option, item) {
      if (option.id === 'add') this.updateEmissors(option)
      else if (item) {
        if (option.id === 'edit') {
          Object.keys(item).forEach((key) => {
            if (this.form[key]) this.form[key].value = item[key]
          })
          this.updateEmissors(option)
        } else if (option.id === 'delete') this.removeEmissor(item)
      }
    },
    transmitterDragged(event, item) {
      const objectItem = {
        personEmissorId: item.id,
        target: 'item',
        content: 'objectItemData'
      }
      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('text', JSON.stringify(objectItem))
    },
    loadItemIcon(items) {
      items.forEach((element) => {
        element.icon = 'account'
      })
      return items
    },
    updateEmissors(option) {
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.form,
          cardTitle: this.$t('cardTitle'),
          cardSubtitle: option.name.split(' ')[0],
          submitUrl: this.personPath,
          editionMode: option.id === 'edit',
          isInModal: true,
          locale: this.$i18n.locale
        },
        events: {
          'form-saved': this.loadData,
          'form-close': this.resetForm
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    removeEmissor(item) {
      this.$buefy.dialog.confirm({
        title: this.$t('cardTitle', {
          action: this.$t('delete', { element: this.$tc('emissor') || null })
        }),
        message: this.$t('confirmDelete', { element: item.fullName }),
        confirmText: this.$t('delete', { node: null }),
        cancelText: this.$t('cancelButton'),
        type: 'is-danger',
        hasIcon: true,
        onConfirm: () => {
          this.$axios
            .delete(`/Person/${item.id}`)
            .then(() => {
              this.loadData()
            })
            .catch((error) => {
              this.$buefy.toast.open({
                message: error.message,
                type: 'is-danger'
              })
            })
        }
      })
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Emissors",
    "names": "Names",
    "lastNames": "Last Names",
    "modalTitle": "Emissor",
    "editModalTitle": "Edit Emissor",
    "lastNamesPlaceholder": "Put your last name here...",
    "phoneNumber": "Phone number",
    "email": "Email",
    "userName": "User Name",
    "identityNumber": "ID",
    "address": "Address",
    "personInform": "Personal Information",
    "confirmDelete": "Are you sure you want to delete {element}?"
  },
  "es": {
    "cardTitle": "Emisores",
    "names": "Nombre(s)",
    "lastNames": "Apellidos",
    "modalTitle": "Emisor",
    "editModalTitle": "Editar Emisor",
    "personNames": "Nombre(s)",
    "lastNamesPlaceholder": "Introduzca sus apellidos...",
    "phoneNumber": "Número teléfono",
    "email": "Correo",
    "userName": "Nombre Usuario",
    "identityNumber": "CI",
    "address": "Dirección",
    "personInform": "Información Personal",
    "confirmDelete": "¿Seguro que desea eliminar a {element}?"
  }
}
</i18n>
