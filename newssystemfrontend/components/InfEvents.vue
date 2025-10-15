<template>
  <div style="height: 100%; overflow: hidden">
    <section :class="isInsidePane ? 'event-pane' : 'section is-main-section'">
      <table-component
        ref="infotape"
        class="inf-events-table"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        :title="infEventsDefs.title"
        :header-icon="infEventsDefs.headerIcon"
        :headers="infEventsDefs.headers"
        :records="events"
        :draggable="true"
        :is-loading="isLoading"
        :is-detailed="true"
        :show-search-filter="true"
        :selectable="true"
        :row-class="setRowStateStyle"
        :custom-headers="true"
        @filter="searchFilter"
        @onDrop="reIndexEvent"
        @item-selected="updateSelectedEvent"
        @clearSearch="resetForm"
        @detailsOpen="updateExpandedEvent"
        @detailsClose="clearDetailed = true"
        @emit-filter-form="showFilterForm"
      >
        <template #detail="props">
          <div
            v-show="elementsShowMode === 'Table'"
            class="pt-0"
            style="height: 100%"
          >
            <table-component
              ref="eventElements"
              :locale="$i18n.locale"
              :title="$tc('newsElements')"
              header-icon="tools"
              :headers="ElementsForEventDefs.headers"
              :records="timelineItemsList[props.props.index] || []"
              :is-loading="timelineLoading"
              :show-search-filter="true"
              @filter="(text) => filterElementsForEvent(props.props, text)"
            >
              <!-- <template #header-buttons>
                <b-tooltip
                  type="is-info"
                  :label="$t('create', { element: $tc('newsElements', 2) })"
                  position="is-right"
                  :size="infEventsDefs.vbuttons.size"
                >
                  <b-button
                    :class="infEventsDefs.vbuttons.class"
                    :rounded="infEventsDefs.vbuttons.roundedButtons"
                    :outlined="infEventsDefs.vbuttons.outlinedButtons"
                    icon-left="plus"
                    type="is-info"
                    @click="createInfElementInTable"
                  />
                </b-tooltip>
              </template> -->
              <template #row-buttons="record">
                <div class="columns is-gapless is-mobile">
                  <div
                    v-for="(button, key) in ElementsForEventDefs.vrowButtons
                      .buttons"
                    :key="key"
                    class="column"
                  >
                    <b-tooltip
                      :type="button.tooltip.type"
                      :label="button.tooltip.label"
                      :position="button.tooltip.position"
                    >
                      <b-button
                        v-bind="button.props"
                        :class="ElementsForEventDefs.vrowButtons.class"
                        :rounded="
                          ElementsForEventDefs.vrowButtons.roundedButtons
                        "
                        :outlined="
                          ElementsForEventDefs.vrowButtons.outlinedButtons
                        "
                        :icon-left="button.icon"
                        :type="button.type"
                        :size="ElementsForEventDefs.vrowButtons.size"
                        @click="button.action(record.record, props.props)"
                      />
                    </b-tooltip>
                  </div>
                </div>
              </template>
            </table-component>
          </div>
          <div
            v-show="elementsShowMode === 'Timeline'"
            class="pt-0"
            style="height: 100%"
          >
            <timeline
              :timeline-id="`detail-timeline-${props.props.id}`"
              :rolling-mode="{ follow: false }"
              :min="timelineStart || undefined"
              :max="timelineEnd || undefined"
              :groups="currentTimelineGroups"
              :items="timelineItemsList[props.props.index] || []"
              :is-loading="timelineLoading"
              :on-add="addInfElement"
              :on-drop-object-on-item="addDataOnItem"
              :on-update="updateInfElement"
              :on-remove="onDeleteElement"
              :context-menu-options="timelineCtxItems"
              @context-menu-open="handleTimelineCtxOpen"
              @context-menu-clicked="handleTimelineCtxClicked"
            />
          </div>
        </template>
        <template #header-extra-content>
          <context-menu
            v-if="isInsidePane && selectedEmission"
            id="infevents-context-menu"
            :parent="$refs.infotape"
            :options="eventMenuOptions"
            @optionClicked="handleMenuClicked"
          />
          <b-field class="mr-3 mb-0">
            <b-radio-button
              v-model="elementsShowMode"
              native-value="Table"
              size="is-medium"
              type="is-primary is-light is-outlined"
              class="mr-1"
            >
              <b-icon icon="table-eye"></b-icon>
            </b-radio-button>

            <b-radio-button
              v-model="elementsShowMode"
              native-value="Timeline"
              size="is-medium"
              type="is-primary is-light is-outlined"
            >
              <b-icon icon="chart-timeline-variant-shimmer"></b-icon>
            </b-radio-button>
          </b-field>
          <div
            class="time-clocks is-flex mr-3 mb-0 mt-1"
            style="justify-content: center"
          >
            <RundownTimers :emission-aviable-time="emissionAviableTime" />
          </div>
        </template>
        <template #header-buttons>
          <template v-for="(button, key) in infEventsDefs.vbuttons.buttons">
            <b-tooltip
              v-show="button.show"
              :key="key"
              :type="button.tooltip.type"
              :label="button.tooltip.label"
              :position="button.tooltip.position"
              :size="infEventsDefs.vbuttons.size"
            >
              <b-button
                v-bind="button.props"
                :class="infEventsDefs.vbuttons.class"
                :rounded="infEventsDefs.vbuttons.roundedButtons"
                :outlined="infEventsDefs.vbuttons.outlinedButtons"
                :icon-left="button.icon"
                :type="button.type"
                @click="button.action"
              />
            </b-tooltip>
          </template>
        </template>
        <template #right-header-content>
          <b-tooltip
            type="is-primary"
            :label="$t('reloadButton')"
            :size="infEventsDefs.vbuttons.size"
            position="is-left"
          >
            <b-button
              :class="infEventsDefs.vbuttons.class"
              :rounded="infEventsDefs.vbuttons.roundedButtons"
              :outlined="infEventsDefs.vbuttons.outlinedButtons"
              icon-left="reload"
              type="is-primary is-light"
              @click="loadData"
            />
          </b-tooltip>
          <b-tooltip
            type="is-primary"
            :label="$t('filter')"
            size="is-small"
            position="is-left"
            class="filter-button"
          >
            <b-button
              class="table-buttons"
              :rounded="infEventsDefs.vbuttons.roundedButtons"
              :outlined="infEventsDefs.vbuttons.outlinedButtons"
              icon-left="filter"
              type="is-primary is-light"
              :disabled="!selectedEmission"
              @click="showFilterForm"
            >
              <span v-show="filtersCount > 0" class="filter-badge">{{
                filtersCount
              }}</span>
            </b-button>
          </b-tooltip>
        </template>
        <template #row-buttons="record">
          <div class="columns is-gapless is-mobile">
            <div
              v-for="(button, key) in infEventsDefs.vrowButtons.buttons"
              :key="key"
              class="column"
            >
              <b-tooltip
                :type="button.tooltip.type"
                :label="button.tooltip.label"
                :position="button.tooltip.position"
              >
                <b-button
                  v-bind="button.props"
                  :class="infEventsDefs.vrowButtons.class"
                  :rounded="infEventsDefs.vrowButtons.roundedButtons"
                  :outlined="infEventsDefs.vrowButtons.outlinedButtons"
                  :icon-left="button.icon"
                  :type="button.type"
                  :size="infEventsDefs.vrowButtons.size"
                  @click="button.action(record)"
                />
              </b-tooltip>
            </div>
          </div>
        </template>
      </table-component>
    </section>
  </div>
</template>

<script>
import {
  ContextMenu,
  DateColumnComponent,
  TextComponent,
  FullDateTimePickerComponent,
  AdvancedFilterComponent,
  SelectComponent,
  NumberComponent,
  TimeComponent,
  GenericFiltersMixin,
  ContentSelectColumnComponent
} from 'premium-tesh-ui-lib'
import InfEventsMixin from '@/mixins/InfEventsMixin'
import infElementMixin from '@/mixins/infElementMixin'
import newsElementsMixin from '@/mixins/newsElementsMixin'
import timelineMixin from '@/mixins/timelineMixin'
import complexElementMixin from '@/mixins/complexElementMixin'
import typesMixin from '@/mixins/typesMixin'
import RundownTimers from '@/components/RundownTimers.vue'
import Timeline from '@/components/Timeline'
import dayjs from '~/node_modules/dayjs'
const duration = require('dayjs/plugin/duration')
dayjs.extend(duration)

const createUrl = '/StepOutlineEvents/Event'
const updateUrl = '/StepOutlineEvents'

export default {
  name: 'InfEvent',
  components: { ContextMenu, Timeline, RundownTimers },
  mixins: [
    InfEventsMixin,
    GenericFiltersMixin,
    infElementMixin,
    newsElementsMixin,
    timelineMixin,
    complexElementMixin,
    typesMixin
  ],
  props: {
    isInsidePane: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      infEventsDefs: {
        headers: [
          {
            text: this.$t('indexLabel'),
            align: 'center',
            sortable: true,
            value: 'index',
            filter: {
              useFilter: true,
              isActive: false,
              filterForm: {
                TextFilter: {
                  title: this.$t('cardTitle'),
                  icon: 'text-box',
                  form: {
                    Index: {
                      type: NumberComponent,
                      default: 0,
                      'field-wrapper': { class: 'is-12' },
                      'field-input': {
                        isRequired: false,
                        label: this.$t('indexLabel'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('indexLabel').toLowerCase()
                        }),
                        controlsPosition: 'compact',
                        controlsAlignment: 'center',
                        showClearIcon: true,
                        min: 1
                      },
                      save: (v) => {
                        return v ? v - 1 : null
                      },
                      operators: ['==', '<', '>'],
                      activeOperator: '=='
                    }
                  }
                }
              }
            }
          },
          // For updates on row state selection must be enabled to track row changes
          {
            text: this.$t('stateLabel'),
            value: '',
            align: 'center',
            sortable: true,
            custom: true,
            class: 'state-column',
            render: {
              type: ContentSelectColumnComponent,
              props: {
                optionItems: [],
                optionId: 'id',
                optionName: 'name',
                locale: this.$i18n.locale
              },
              rendervalue: (row) => {
                return (
                  { name: row.eventStateName, id: row.eventStateId } || '---'
                )
              },
              events: {
                'selection-update': (v) => {
                  if (this.selectedEvent) {
                    this.selectedEvent.eventStateId = v
                    this.updateEventState(this.selectedEvent, v)
                  }
                }
              }
            },
            filter: {
              useFilter: true,
              isActive: false,
              filterForm: {
                TextFilter: {
                  title: this.$t('cardTitle'),
                  icon: 'text-box',
                  form: {
                    EventStateId: {
                      type: SelectComponent,
                      default: '',
                      'field-wrapper': { class: 'is-12' },
                      'field-input': {
                        isRequired: false,
                        label: this.$t('stateLabel'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('stateLabel').toLowerCase()
                        }),
                        expanded: true,
                        optionId: 'id',
                        optionName: 'name',
                        optionItems: []
                      }
                    }
                  }
                }
              }
            }
          },
          {
            text: this.$t('nameLabel'),
            value: 'eventName',
            align: 'left',
            sortable: true,
            filter: {
              useFilter: true,
              isActive: false,
              filterForm: {
                TextFilter: {
                  title: this.$t('cardTitle'),
                  icon: 'text-box',
                  form: {
                    Name: {
                      type: TextComponent,
                      'field-wrapper': { class: 'is-12' },
                      'field-input': {
                        isRequired: false,
                        label: this.$t('nameLabel'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('nameLabel').toLowerCase()
                        }),
                        showClearIcon: true
                      },
                      operators: ['==', '@=*'],
                      activeOperator: '=='
                    }
                  }
                }
              }
            }
          },
          {
            text: this.$t('durationLabel'),
            value: 'duration',
            align: 'left',
            sortable: true,
            custom: true,
            rendervalue: (value) => {
              const time = dayjs.duration(value)
              return time.format('HH:mm:ss')
            },
            filter: {
              useFilter: true,
              isActive: false,
              filterForm: {
                TextFilter: {
                  title: this.$t('cardTitle'),
                  icon: 'text-box',
                  form: {
                    Duration: {
                      type: TimeComponent,
                      default: '',
                      'field-wrapper': { class: 'is-12' },
                      'field-input': {
                        isRequired: false,
                        label: this.$t('durationLabel'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('durationLabel').toLowerCase()
                        }),
                        showClearButton: true
                      },
                      save: (value) => {
                        const duration = value
                          ? value.getHours() * 3600000 +
                            value.getMinutes() * 60000 +
                            value.getSeconds() * 1000 +
                            0
                          : null
                        return duration
                      },
                      operators: ['==', '<', '>'],
                      activeOperator: '=='
                    }
                  }
                }
              }
            }
          },
          {
            text: this.$t('startLabel'),
            value: 'startBy',
            align: 'left',
            sortable: true,
            render: {
              type: DateColumnComponent,
              props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
              rendervalue: (value) => {
                return value || '---'
              }
            },
            filter: {
              useFilter: true,
              isActive: false,
              filterForm: {
                TextFilter: {
                  title: this.$t('cardTitle'),
                  icon: 'text-box',
                  form: {
                    StartBy: {
                      type: FullDateTimePickerComponent,
                      'field-wrapper': { class: 'is-12' },
                      'field-input': {
                        isRequired: false,
                        label: this.$t('startLabel'),
                        placeholder: this.$t('placeholder', {
                          key: this.$t('value').toLowerCase()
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
                          this.filterForm.DetailsFilter.form.StartBy.activeOperator =
                            value
                          this.filterForm.DetailsFilter.form.StartBy[
                            'field-input'
                          ].activeOperator = value
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          {
            text: this.$t('createdBy'),
            value: 'createdBy',
            align: 'left',
            sortable: true,
            custom: true,
            rendervalue: (value) => {
              return value || '---'
            },
            filter: {
              useFilter: true,
              isActive: false,
              filterForm: {
                TextFilter: {
                  title: this.$t('cardTitle'),
                  icon: 'text-box',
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
                    }
                  }
                }
              }
            }
          },
          {
            text: this.$t('createDateTime'),
            value: 'createdDate',
            align: 'left',
            sortable: true,
            render: {
              type: DateColumnComponent,
              props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
              rendervalue: (value) => {
                return value || '---'
              }
            },
            filter: {
              useFilter: true,
              isActive: false,
              filterForm: {
                TextFilter: {
                  title: this.$t('cardTitle'),
                  icon: 'text-box',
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
                    }
                  }
                }
              }
            }
          },
          {
            text: this.$t('modifiedBy'),
            value: 'modifiedBy',
            align: 'left',
            sortable: true,
            custom: true,
            rendervalue: (value) => {
              return value || '---'
            },
            filter: {
              useFilter: true,
              isActive: false,
              filterForm: {
                TextFilter: {
                  title: this.$t('cardTitle'),
                  icon: 'text-box',
                  form: {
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
                }
              }
            }
          },
          {
            text: this.$t('modifyDateTime'),
            value: 'modifiedDate',
            align: 'left',
            sortable: true,
            render: {
              type: DateColumnComponent,
              props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
              rendervalue: (value) => {
                return value || '---'
              }
            },
            filter: {
              useFilter: true,
              isActive: false,
              filterForm: {
                TextFilter: {
                  title: this.$t('cardTitle'),
                  icon: 'text-box',
                  form: {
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
              }
            }
          },
          {
            text: '',
            value: '',
            fixed: true,
            sortable: false,
            class: 'pa-1',
            action: true,
            filter: {
              useFilter: false
            }
          }
        ],
        vbuttons: {
          roundedButtons: true,
          outlinedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          buttons: [
            {
              show: true,
              icon: 'plus',
              type: 'is-info',
              tooltip: {
                label: this.$t('createButton'),
                type: 'is-info',
                position: 'is-right'
              },
              action: () => {
                this.createEvent(this.eventMenuOptions[1])
              }
            },
            {
              show: true,
              icon: 'calendar-multiple',
              type: 'is-info',
              tooltip: {
                label: this.$t('addButton'),
                type: 'is-info',
                position: 'is-right'
              },
              action: () => {
                this.addEvent(this.eventMenuOptions[0])
              }
            },
            {
              show: true,
              icon: 'calendar-import',
              type: 'is-info',
              tooltip: {
                label: this.$t('importEvents'),
                type: 'is-info',
                position: 'is-right'
              },
              action: () => {
                this.importEvents()
              }
            }
          ]
        },
        vrowButtons: {
          roundedButtons: true,
          outlinedButtons: false,
          size: 'is-small',
          class: 'table-buttons',
          buttons: [
            {
              show: true,
              icon: 'pencil',
              type: '',
              tooltip: {
                label: this.$t('editButton'),
                type: 'is-white',
                position: 'is-top'
              },
              action: (record) => {
                this.editEvent(this.eventMenuOptions[2], record)
              }
            },
            {
              show: true,
              icon: 'trash-can-outline',
              type: 'is-danger',
              tooltip: {
                label: this.$t('deleteButton'),
                type: 'is-danger',
                position: 'is-top'
              },
              action: (record) => {
                this.deleteEvent(record)
              }
            }
          ]
        },
        title: this.$t('cardTitle'),
        modalTitle: this.$t('modalTitle'),
        editModalTitle: this.$t('editModalTitle'),
        headerIcon: 'calendar-multiple',
        form: {}
      },
      filterForm: {
        InfEventFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          form: {
            Name: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('nameLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('nameLabel').toLowerCase()
                }),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            EventStateId: {
              type: SelectComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('stateLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('stateLabel').toLowerCase()
                }),
                expanded: true,
                optionId: 'id',
                optionName: 'name',
                optionItems: []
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
          }
        },
        DetailsFilter: {
          title: this.$t('details'),
          icon: 'calendar',
          form: {
            Index: {
              type: NumberComponent,
              default: 0,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('indexLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('indexLabel').toLowerCase()
                }),
                controlsPosition: 'compact',
                controlsAlignment: 'center',
                showClearIcon: true,
                min: 1
              },
              operators: ['==', '<', '>'],
              activeOperator: '=='
            },
            Duration: {
              type: TimeComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('durationLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('durationLabel').toLowerCase()
                }),
                showClearButton: true
              },
              save: (value) => {
                const duration = value
                  ? value.getHours() * 3600000 +
                    value.getMinutes() * 60000 +
                    value.getSeconds() * 1000 +
                    0
                  : null
                return duration
              },
              operators: ['==', '<', '>'],
              activeOperator: '=='
            },
            StartBy: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('startLabel'),
                placeholder: this.$t('placeholder', {
                  key: this.$t('value').toLowerCase()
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
                  this.filterForm.DetailsFilter.form.StartBy.activeOperator =
                    value
                  this.filterForm.DetailsFilter.form.StartBy[
                    'field-input'
                  ].activeOperator = value
                }
              }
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
      searchText: '',
      filters: '',
      filtersCount: 0,
      filtersConstants: {
        Name: 'eventName',
        EventStateId: 'eventStateId',
        Index: 'index',
        Duration: 'duration',
        StartBy: 'startBy',
        EndsIn: 'endsIn',
        CreatedBy: 'createdBy',
        CreatedDate: 'createdDate',
        ModifiedBy: 'modifiedBy',
        ModifiedDate: 'modifiedDate'
      },
      stepOutlineId: null,
      isLoading: false,
      showText: false,
      selectedEvent: null,
      expandedEvent: null,
      timelineLoading: false,
      timelineItemsList: [],
      ElementsForEventDefs: {
        headers: [
          {
            text: this.$t('ID'),
            align: 'center',
            sortable: false,
            value: 'elementId'
          },
          {
            text: this.$t('nameLabel'),
            value: 'elementName',
            align: 'left',
            sortable: true
          },
          {
            text: this.$t('estimatedTime'),
            value: 'estimatedTime',
            align: 'left',
            sortable: false,
            custom: true,
            rendervalue: (value) => {
              const time = dayjs.duration(value || 0)
              return time.format('HH:mm:ss')
            }
          },
          {
            text: this.$t('code'),
            value: 'code',
            align: 'left',
            sortable: true
          },
          {
            text: this.$t('elementType'),
            value: 'elementType',
            align: 'left',
            sortable: false,
            rendervalue: (v) => {
              let typeData = null
              if (v) typeData = this.getElementTypeData(v)
              return typeData ? typeData.name : '---'
            }
          },
          {
            text: this.$t('startLabel'),
            value: 'startBy',
            align: 'left',
            sortable: false,
            render: {
              type: DateColumnComponent,
              props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
              rendervalue: (value) => {
                return value || '---'
              }
            }
          },
          {
            text: this.$t('departureLabel'),
            value: 'departureName',
            align: 'left',
            sortable: true
          },
          {
            text: this.$t('resourceE'),
            value: 'emissionResourceName',
            align: 'left',
            sortable: true
          },
          {
            text: this.$tc('location'),
            value: 'locationName',
            align: 'left',
            sortable: true
          },
          {
            text: this.$tc('emissor'),
            value: 'personName',
            align: 'left',
            sortable: true
          },
          {
            text: this.$t('createdBy'),
            value: 'createdBy',
            align: 'left',
            sortable: false,
            custom: true,
            rendervalue: (value) => {
              return value || '---'
            }
          },
          {
            text: this.$t('createDateTime'),
            value: 'createdDate',
            align: 'left',
            sortable: false,
            render: {
              type: DateColumnComponent,
              props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
              rendervalue: (value) => {
                return value || '---'
              }
            }
          },
          {
            text: this.$t('modifiedBy'),
            value: 'modifiedBy',
            align: 'left',
            sortable: false,
            custom: true,
            rendervalue: (value) => {
              return value || '---'
            }
          },
          {
            text: this.$t('modifyDateTime'),
            value: 'modifiedDate',
            align: 'left',
            sortable: false,
            render: {
              type: DateColumnComponent,
              props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
              rendervalue: (value) => {
                return value || '---'
              }
            }
          },
          {
            text: '',
            value: '',
            fixed: true,
            sortable: false,
            class: 'pa-1',
            action: true
          }
        ],
        vrowButtons: {
          roundedButtons: true,
          outlinedButtons: false,
          size: 'is-small',
          class: 'table-buttons',
          buttons: [
            {
              show: true,
              icon: 'pencil',
              type: '',
              tooltip: {
                label: this.$t('editButton'),
                type: 'is-white',
                position: 'is-top'
              },
              action: (record) => {
                this.updateInfElement(record)
              }
            },
            {
              show: true,
              icon: 'trash-can-outline',
              type: 'is-danger',
              tooltip: {
                label: this.$t('deleteButton'),
                type: 'is-danger',
                position: 'is-top'
              },
              action: (record, event) => {
                this.removeElement(record, event)
              }
            }
          ]
        }
      },
      elementsShowMode: 'Table'
    }
  },
  computed: {
    getBasePath() {
      return this.selectedEmission
        ? this.filters !== ''
          ? `/StepOutlineEvents/Emission/${this.selectedEmission.id}?Filters=${this.filters}`
          : this.searchText !== ''
          ? `/StepOutlineEvents/Emission/${this.selectedEmission.id}?searchText=${this.searchText}`
          : `/StepOutlineEvents/Emission/${this.selectedEmission.id}`
        : this.currentTemplate
        ? this.filters !== ''
          ? `/StepOutlineEvents/Template/${this.currentTemplate.id}?Filters=${this.filters}`
          : this.searchText !== ''
          ? `/StepOutlineEvents/Template/${this.currentTemplate.id}?searchText=${this.searchText}`
          : `/StepOutlineEvents/Template/${this.currentTemplate.id}`
        : null
    },
    emissionsUrl() {
      return `/Emission`
    },
    eventsUrl() {
      return `/Event`
    },
    selectedEmission() {
      return this.$store.state.selectedEmission
    },
    currentTemplate() {
      return this.$store.state.selectedTemplate
    },
    deleteUrl() {
      return `/StepOutlineEvents`
    },
    currentStepOutline() {
      return this.stepOutlineId
    },
    emissionAviableTime() {
      return this.selectedEmission ? this.emissionTime : 0
    },
    currentTimelineGroups() {
      return this.$store.state.timelineDepartures || []
    }
  },
  created() {
    if (this.selectedEmission !== null) {
      this.loadData()
    }
    if (this.isInsidePane) {
      this.infEventsDefs.form = this.CreateEventForm
      this.infEventsDefs.createUrl = createUrl
      this.infEventsDefs.updateUrl = updateUrl
      this.infEventsDefs.crud = this.crud
    } else this.infEventsDefs.form = this.EventForm

    this.loadNews()
    this.loadStates()
    this.loadEvents()
    this.loadTemplates()
  },
  mounted() {
    this.prepareTabsForm()
    this.timelineCtx = [...this.menuOptions]
    this.loadElementTypes()
  },
  methods: {
    reIndexUrl(stepOutlineEventId, newIndex) {
      return `/StepOutlineEvents/${stepOutlineEventId}/Index/${newIndex}`
    },
    async reIndexEvent(payload) {
      this.isLoading = true
      await this.$axios
        .post(
          `${this.reIndexUrl(
            this.events[payload.draggIndex].id,
            payload.index + 1
          )}`
        )
        .then((response) => {
          this.events = response.data.events
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError'),
            type: 'is-danger'
          })
          // eslint-disable-next-line no-console
          console.log(error)
        })
        .finally(() => {
          this.isLoading = false
          this.selectedEvent = null
        })
    },
    orderEventsByIndex(events, oldIndex, newIndex) {
      const temp = Object.assign({}, events[newIndex])
      Object.assign(events[newIndex], events[oldIndex])
      Object.assign(events[oldIndex], temp)
    },
    deleteEvent(record) {
      this.$buefy.dialog.confirm({
        message: this.$t('confirmMssg'),
        type: 'is-danger',
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        onCancel: () => (this.selectedElementTempl = null),
        onConfirm: () => {
          this.isLoading = true
          this.$axios
            .delete(`${this.deleteUrl}/${record.record.id}`)
            .then((response) => {
              this.events.splice(record.record.index - 1, 1)
            })
            .catch((error) => {
              this.$buefy.toast.open({
                message: error.message,
                type: 'is-danger'
              })
            })
            .finally(() => {
              this.selectedEvent = null
              this.isLoading = false
              this.$emit('updated-emissions-events')
              this.$cookies.setCookie('newEventsUpdate', true)
            })
        }
      })
    },
    showFilterForm(value) {
      const field = this.infEventsDefs.headers.find((el) => el.value === value)
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: field ? field.filter.filterForm : this.filterForm,
          isInModal: true,
          filterType: 'stepOutlineEvents',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardTitle: this.$t('cardTitle'),
          cardSubtitle: this.$t('filter'),
          enableAdvancedSearch: false,
          modalWidth: field ? 500 : 700,
          simpleMode: !!field
        },
        events: {
          'filters-updated': this.updateFilters,
          'count-results': (q) => this.countResults(q, this.getBasePath),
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
      this.loadData()
    },
    async countResults(queries, filterType) {
      this.queries = { ...this.queries, ...queries }
      this.filters = this.generateUrlFilters()
      try {
        const url = `${this.getBasePath}`
        const response = await this.$axios.get(url)
        if (response.data)
          this.$nuxt.$emit('results-count', response.data.events.length)
      } catch (error) {
        this.$nuxt.$emit('results-count', null)
        this.$buefy.snackbar.open({
          message: 'Error: ' + error,
          queue: false
        })
      }
    },
    generateUrlFilters() {
      const array = []
      let str = ''

      if (this.queries.Name) {
        if (this.queries.Name.value) {
          str =
            this.filtersConstants.Name +
            this.queries.Name.activeOperator +
            this.queries.Name.value
          array.push(str)
          this.activeFilter(this.filtersConstants.Name, true)
        } else {
          this.activeFilter(this.filtersConstants.Name, false)
        }
      }
      if (this.queries.EventStateId) {
        if (this.queries.EventStateId.value) {
          str =
            this.filtersConstants.EventStateId +
            '==' +
            this.queries.EventStateId.value
          array.push(str)
          this.infEventsDefs.headers[1].filter.isActive = true
        } else {
          this.infEventsDefs.headers[1].filter.isActive = false
        }
      }

      if (this.queries.Index) {
        if (this.queries.Index.value) {
          str = this.filtersConstants.Index + '==' + this.queries.Index.value
          array.push(str)
          this.activeFilter(this.filtersConstants.Index, true)
        } else {
          this.activeFilter(this.filtersConstants.Index, false)
        }
      }
      if (this.queries.Duration) {
        if (this.queries.Duration.value) {
          str =
            this.filtersConstants.Duration +
            this.queries.Duration.activeOperator +
            this.queries.Duration.value
          array.push(str)
          this.activeFilter(this.filtersConstants.Duration, true)
        } else {
          this.activeFilter(this.filtersConstants.Duration, false)
        }
      }
      if (this.queries.StartBy) {
        if (this.queries.StartBy.value) {
          str =
            this.filtersConstants.StartBy +
            this.queries.StartBy.activeOperator +
            this.queries.StartBy.value
          array.push(str)
          this.activeFilter(this.filtersConstants.StartBy, true)
        } else {
          this.activeFilter(this.filtersConstants.StartBy, false)
        }
      }
      if (this.queries.CreatedBy) {
        if (this.queries.CreatedBy.value) {
          str =
            this.filtersConstants.CreatedBy +
            this.queries.CreatedBy.activeOperator +
            this.queries.CreatedBy.value
          array.push(str)
          this.activeFilter(this.filtersConstants.CreatedBy, true)
        } else {
          this.activeFilter(this.filtersConstants.CreatedBy, false)
        }
      }
      if (this.queries.ModifiedBy) {
        if (this.queries.ModifiedBy.value) {
          str =
            this.filtersConstants.ModifiedBy +
            this.queries.ModifiedBy.activeOperator +
            this.queries.ModifiedBy.value
          array.push(str)
          this.activeFilter(this.filtersConstants.ModifiedBy, true)
        } else {
          this.activeFilter(this.filtersConstants.ModifiedBy, false)
        }
      }

      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'CreatedDate',
          'CreatedDate',
          this.queries,
          this.filtersConstants
        )
      )
      if (this.queries.CreatedDate && this.queries.CreatedDate.value) {
        this.activeFilter(this.filtersConstants.CreatedDate, true)
      } else {
        this.activeFilter(this.filtersConstants.CreatedDate, false)
      }
      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'ModifiedDate',
          'ModifiedDate',
          this.queries,
          this.filtersConstants
        )
      )
      if (this.queries.ModifiedDate && this.queries.ModifiedDate.value) {
        this.activeFilter(this.filtersConstants.ModifiedDate, true)
      } else {
        this.activeFilter(this.filtersConstants.ModifiedDate, false)
      }
      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'StartBy',
          'StartBy',
          this.queries,
          this.filtersConstants
        )
      )
      if (this.queries.MaxResults) {
        if (this.$refs.infotape)
          this.$refs.infotape.pagination.itemsPerPage = this.queries.MaxResults
      }

      return array.join(',')
    },
    resetForm() {
      this.filters = ''
      this.searchText = ''
      // if (this.selectedEmission !== null) {
      //   this.loadData()
      // }
    },
    updateSelectedEvent(event) {
      this.selectedEvent = event
      this.$store.commit('updateSelectedInfEvent', event ? { ...event } : null)
    },
    updateExpandedEvent(event) {
      this.timelineLoading = true
      this.expandedEvent = event
      // Update Event Timeline
      const eventEnd = dayjs(event.startBy).add(event.duration)
      this.timelineOffset = dayjs(event.startBy).diff(
        dayjs(event.startBy).hour(0).minute(0).second(0)
      )

      this.timelineStart = dayjs(event.startBy)
        .hour(0)
        .minute(0)
        .second(0)
        .toDate()
      this.timelineEnd = dayjs(eventEnd).add(-this.timelineOffset).toDate()

      this.$store.commit('updateSelectedInfEvent', event)
      if (this.currentTimelineGroups.length)
        this.$axios
          .get(`/ElementsForStepOutlineEvent/${event.id}`)
          .then((response) => {
            this.createTimelineItems(response.data.elementForEvents)
            this.timelineItemsList[event.index] = response.data.elementForEvents
          })
          .catch((error) => {
            this.$buefy.toast.open({
              message: error.message,
              type: 'is-danger'
            })
          })
          .finally(() => {
            this.timelineLoading = false
          })
    },
    searchFilter(searchFilterText) {
      if (this.getBasePath !== null) {
        this.searchText = searchFilterText
        this.loadData()
      } else {
        this.$buefy.toast.open({
          message: this.$t('noEmissionWarn'),
          type: 'is-warning'
        })
      }
    },
    loadInfElementData(element) {
      return new Promise((resolve, reject) => {
        if (this.timelineItemsList.length > this.expandedEvent.index) {
          const res = this.findTimelineItem(
            this.timelineItemsList[this.expandedEvent.index],
            element.id
          )
          this.elementInCtx = res
          if (res) resolve(res)
          else reject(new Error('Item not found'))
        } else reject(new Error('Item not found'))
      })
    },
    updateEventState(event, newState) {
      this.isLoading = true
      this.$axios
        .put(`/StepOutlineEvents/${event.id}/State/${newState}`)
        .then((response) => {
          const temp = [...this.events]
          this.$emit('update-bkg-events', this.createTimelineBckItems(temp))
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError'),
            type: 'is-danger'
          })
          // eslint-disable-next-line no-console
          console.log(error)
        })
        .finally(() => {
          this.isLoading = false
        })
    },
    checkItemAllowed(item) {
      if (item.group) {
        const str = item.group.split('-')
        if (str && !str[str.length - 1].includes(`${item.elementType}`)) {
          this.$buefy.toast.open({
            message: this.$t('noAllowedType'),
            type: 'is-warning',
            duration: 7000,
            pauseOnHover: true
          })
          return false
        } else return true
      }
    },
    onUpdateInfElement(elements) {
      this.timelineLoading = true
      if (this.expandedEvent) {
        this.createTimelineItems(elements)
        this.timelineItemsList[this.expandedEvent.index] = elements
      }
      this.timelineLoading = false
    },
    removeElement(item, list) {
      this.$buefy.dialog.confirm({
        message: this.$t('confirmMssg'),
        type: 'is-danger',
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        onCancel: () => (this.selectedElementTempl = null),
        onConfirm: () => this.removeRecord(item, list)
      })
    },
    removeRecord(item, event) {
      if (item.stepOutlinesEventId)
        this.$axios
          .delete(`/ElementsForStepOutlineEvent/${item.id}`)
          .then((response) => {
            this.$store.commit('updateInfElement', null)
            this.updateExpandedEvent(event)
            this.$buefy.toast.open({
              message: `${this.$t('deleteSuccess')}`,
              type: 'is-success'
            })
          })
          .catch((error) => {
            this.$buefy.toast.open({
              message: `Error: ${error.message}`,
              type: 'is-danger'
            })
          })
    },
    filterElementsForEvent(event, searchText) {
      this.timelineLoading = true
      this.$axios
        .get(
          `/ElementsForStepOutlineEvent/${event.id}?searchText=${searchText}`
        )
        .then((response) => {
          this.createTimelineItems(response.data.elementForEvents)
          this.timelineItemsList[event.index] = response.data.elementForEvents
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: error.message,
            type: 'is-danger'
          })
        })
        .finally(() => {
          this.timelineLoading = false
        })
    },
    activeFilter(value, active) {
      this.infEventsDefs.headers.forEach((header) => {
        if (header.value === value) {
          header.filter.isActive = active
        }
      })
    }
  }
}
</script>
<style lang="scss">
.event-pane {
  padding: 0;
  height: 100%;
  div.table-container {
    &.table-wrapper {
      height: 100%;
      overflow-y: auto;
    }
    &.card-section {
      height: 100%;
      div.card {
        border-radius: 1rem;
        min-height: unset;
        box-shadow: none;
        header.card-header {
          border-top-left-radius: 1rem;
          border-top-right-radius: 1rem;
          margin-bottom: 5px;
          box-shadow: none;
        }
        div.card-content {
          padding: 1;
          overflow: hidden;
          > div.b-table {
            height: 100%;
            padding-bottom: 5.5rem;
            div.table-wrapper.table-container {
              scrollbar-width: thin; /* "auto" or "thin" Firefox */
              scrollbar-color: #716aca #ffff; /* scroll thumb and track Firefox*/
              /* width */
              &::-webkit-scrollbar {
                height: 6px;
                width: 6px;
              }

              /* Track */
              &::-webkit-scrollbar-track {
                background: #ffff;
                border-radius: 6px;
              }

              /* Handle */
              &::-webkit-scrollbar-thumb {
                background: #716aca;
                border-radius: 6px;
              }

              /* Handle on hover */
              &::-webkit-scrollbar-thumb:hover {
                background: #7972d8;
              }
            }
            table {
              tr.is-selected {
                background-color: #716acab8;
                // color: #716acab5;
                // font-weight: 600;
              }
            }
          }
        }
      }
    }
  }
}
</style>
<i18n>
{
  "en": {
    "cardTitle": "Informative Events",
    "stateLabel": "Approval Status",
    "emissionLabel": "First Emission",
    "nameLabel": "Name",
    "newsTextLabel": "News",
    "newsSourceLabel": "News Source",
    "modalTitle": "Informative Events",
    "editModalTitle": "Edit Informative Events",
    "headerElement": "Header",
    "placeholderSelect": "Select a {key}...",
    "durationLabel": "Duration",
    "departurePath": "Departure Path",
    "startLabel": "Start By",
    "endLabel": "Ends In",
    "indexLabel": "Index",
    "addButton": "Add Informative Event",
    "createButton": "Create Informative Event",
    "reloadButton": "Reload Informative Events",
    "noEmissionWarn": "Warning! First select an Emission",
    "details": "Details Informative Event",
    "importEvents": "Import"
  },
  "es": {
    "cardTitle": "Eventos Informativos",
    "stateLabel": "Estado de Aprobación",
    "emissionLabel": "Primera Emisión",
    "nameLabel": "Nombre",
    "newsTextLabel": "Noticia",
    "newsSourceLabel": "Fuente de la Noticia",
    "modalTitle": "Eventos Informativos",
    "editModalTitle": "Editar Eventos Informativos",
    "headerElement": "Título",
    "placeholderSelect": "Seleccione un(a) {key}...",
    "durationLabel": "Duración",
    "departurePath": "Dirección de Salida",
    "startLabel": "Empieza por",
    "endLabel": "Termina en",
    "indexLabel": "Índice",
    "addButton": "Agregar Evento Informativo",
    "createButton": "Crear Evento Informativo",
    "reloadButton": "Recargar Eventos Informativos",
    "noEmissionWarn": "¡Advertencia! Debe seleccionar una Emisión",
    "details": "Detalles Eventos Informativos",
    "importEvents": "Importar Eventos Informativos"
  }
}
</i18n>
