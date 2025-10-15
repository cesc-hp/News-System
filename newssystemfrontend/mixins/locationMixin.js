import {
  TextComponent,
  FullDateTimePickerComponent,
  DynamicForm,
  AdvancedFilterComponent
} from 'premium-tesh-ui-lib'
import DynamicField from '@/components/DynamicField'
import { nodeSelected, nodeText } from '~/composables/locations'

export default {
  data() {
    return {
      treeData: this.$store.state.locationNodes,
      form: {
        id: {
          type: TextComponent,
          default: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            label: '',
            isRequired: false
          },
          save: (v) => {
            return v || undefined
          }
        },
        parentId: {
          type: TextComponent,
          default: 0,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            label: '',
            isRequired: this.treeData ? this.treeData.length !== 0 : false
          }
        },
        name: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('name'),
            placeholder: this.$t('placeholder', {
              key: this.$t('nameLabel').toLowerCase()
            })
          }
        },
        locationTags: {
          type: DynamicField,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: '',
            parameters: [
              {
                key: {
                  type: TextComponent,
                  default: '',
                  'field-wrapper': { class: 'is-5' },
                  'field-input': {
                    label: this.$t('tagLabel'),
                    isRequired: false
                  }
                },
                value: {
                  type: TextComponent,
                  default: '',
                  'field-wrapper': { class: 'is-5' },
                  'field-input': {
                    label: this.$t('valueLabel'),
                    isRequired: false
                  }
                }
              }
            ]
          },
          events: {
            // input: this.setDynamicValue
          },
          save(newVal) {
            const v = []
            for (const index in newVal) {
              const temp = { key: null, value: null }
              Object.keys(newVal[index]).forEach((field) => {
                if (newVal[index][field].value)
                  temp[field] = newVal[index][field].value.trim()
              })
              v.push(temp)
            }
            return v
          },
          render: (v) => {
            if (v) {
              const temp = {}
              v.forEach((element, index) => {
                temp[index] = {}
                temp[index].key = element.split(':')[0]
                temp[index].value = element.split(':')[1].trim()
              })
              return temp
            }
          },
          value: null
        }
      },
      filterForm: {
        LocationFilter: {
          title: this.$t('cardTitle'),
          icon: 'map-marker-path',
          form: {
            Name: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('locationName'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('locationName').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        UserFilter: {
          title: this.$t('users'),
          icon: 'account',
          form: {
            CreatedBy: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('createdBy'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('value').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            ModifiedBy: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('modifiedBy'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('value').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        DatesFilter: {
          title: this.$t('dates'),
          icon: 'calendar',
          form: {
            CreatedDate: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('createDateTime'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('createDateTime').toLowerCase()
                }),
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.DatesFilter.form.CreatedDate.activeOperator =
                    value
                  this.filterForm.DatesFilter.form.CreatedDate[
                    'field-input'
                  ].activeOperator = value
                }
              }
            },
            ModifiedDate: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('modifyDateTime'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('modifyDateTime').toLowerCase()
                }),
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.DatesFilter.form.ModifiedDate.activeOperator =
                    value
                  this.filterForm.DatesFilter.form.ModifiedDate[
                    'field-input'
                  ].activeOperator = value
                }
              }
            }
          }
        }
      },
      filtersConstants: {
        Name: 'name',
        CreatedBy: 'createdBy',
        CreatedDate: 'createdDate',
        ModifiedBy: 'modifiedBy',
        ModifiedDate: 'modifiedDate'
      },
      filters: '',
      filtersCount: 0,
      ctxNodeLocationTags: [],
      ctxMenuLocationsOpt: [
        {
          icon: 'map-marker-path',
          id: 'add',
          name: this.$t('add', { element: this.$tc('location') })
        },
        {
          icon: 'map-marker-path',
          id: 'edit',
          name: this.$t('edit', { element: this.$tc('location') })
        },
        {
          icon: 'map-marker-path',
          id: 'delete',
          name: this.$t('delete', { element: this.$tc('location') })
        }
      ]
    }
  },
  methods: {
    updateTree() {
      this.toolsOpen = false
      this.isLocationLoading = true
      this.$axios
        .get(`${this.getBasePath}`)
        .then((response) => {
          this.treeData = response.data.results
          this.$refs.treeSelector.defineTreeData(this.treeData)
          this.$store.commit('updateLocationNodes', this.treeData)
        })
        .catch((error) => {
          // eslint-disable-next-line no-console
          console.log(error)
        })
        .finally(() => (this.isLocationLoading = false))
    },
    addChildNode(parent) {
      this.form.parentId.value = parent ? parent.id : this.selected.id || null
      this.form.locationTags.value = null
      this.form.name.value = ''
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.form,
          cardTitle: this.$t('locationAction'),
          cardSubtitle: this.$t('insertNode', { node: null }),
          submitUrl: this.getBasePath,
          editionMode: false,
          isInModal: true,
          locale: this.$i18n.locale,
          cardWidth: 500
        },
        events: {
          'form-saved': this.updateTree
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    editNode(node) {
      this.loadFormData(node)
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.form,
          cardTitle: this.$t('locationAction', {
            action: this.$t('editNode', {
              node: this.selectedNodeText || null
            })
          }),
          submitUrl: this.getBasePath,
          editionMode: true,
          isInModal: true,
          locale: this.$i18n.locale,
          cardWidth: 500
        },
        events: {
          'form-saved': () => {
            this.updateTree()
            this.ctxNodeLocationTags = []
          },
          'form-close': () => {
            this.ctxNodeLocationTags = []
            this.form.locationTags.value = null
          }
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    loadFormData(node) {
      this.form.id.value = node.id
      this.form.parentId.value = node.parent ? node.parent.id : null
      if (!this.form.parentId.value)
        this.form.parentId['field-input'].isRequired = false
      this.form.name.value = node.text || ''
      this.form.locationTags.value =
        this.ctxNodeLocationTags || this.selectedTags
    },
    removeNode(node) {
      this.$buefy.dialog.confirm({
        title: this.$t('locationAction', {
          action: this.$t('deleteNode', { node: node.text || null })
        }),
        message: this.$t('confirmDelete', { node: node.text }),
        confirmText: this.$t('delete', { element: null }),
        cancelText: this.$t('cancelButton'),
        type: 'is-danger',
        hasIcon: true,
        onConfirm: () => {
          this.$axios.delete(`${this.getBasePath}/${node.id}`).then(() => {
            this.updateTree()
          })
        }
      })
    },
    setDynamicValue(newVal) {
      if (newVal) this.form.locationTags.value = newVal
    },
    showFilterForm() {
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: this.filterForm,
          isInModal: true,
          filterType: 'locations',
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
      this.updateTree()
    },
    generateUrlFilters() {
      const array = []
      let str = ''
      const dateQueries = {}
      dateQueries.CreatedDate = { ...this.queries.CreatedDate }
      dateQueries.ModifiedDate = { ...this.queries.ModifiedDate }
      delete this.queries.CreatedDate
      delete this.queries.ModifiedDate

      str = this.urlFilters(this.queries, this.filtersConstants)
      array.push(str)
      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'CreatedDate',
          'CreatedDate',
          dateQueries,
          this.filtersConstants
        )
      )
      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'ModifiedDate',
          'ModifiedDate',
          dateQueries,
          this.filtersConstants
        )
      )

      return array.join(',')
    },
    resetForm() {
      // this.filters = ''
      this.updateTree()
      this.ctxNodeLocationTags = []
    },
    handleCtxMenuClicked(option, node) {
      if (option.id === 'add') this.addChildNode(node)
      else if (option.id === 'edit') {
        Object.keys(node.data).forEach((element) => {
          if (typeof node.data[element] === 'object') {
            this.ctxNodeLocationTags.push(node.data[element].tags)
          }
        })
        this.editNode(node)
      } else if (option.id === 'delete') this.removeNode(node)
    }
  },
  computed: {
    selected() {
      return nodeSelected.value
    },
    selectedNodeText() {
      return nodeText.value
    }
  }
}
