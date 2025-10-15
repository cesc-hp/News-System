<template>
  <div class="escaleta">
    <splitpanes
      class="default-theme"
      :style="$mq === 'fullhd' ? `height: 89vh` : `height: 83.5vh`"
    >
      <!-- Left Splitter -->
      <pane v-if="showLeft" :size="showTools && showMain ? '20' : '100'"
        ><emissions
          :update-content="emissionUpdate"
          @updated-contents="emissionUpdate = false"
      /></pane>
      <!-- Main splitter (Left|CENTER|Right) -->
      <pane
        v-show="showMain"
        :size="showTools && visiblePanes.length ? '60' : '80'"
      >
        <splitpanes horizontal>
          <pane
            v-if="visiblePanes.includes(6)"
            :size="visiblePanes.includes(7) ? '51' : '100'"
            ><inf-events
              @updated-emissions-events="reloadEmissionsTree"
              @update-bkg-events="updateTimelineBkg"
          /></pane>
          <pane v-show="visiblePanes.includes(7)"
            ><timeline
              ref="timeline"
              :editable="{
                add: $store.state.selectedInfEvent ? true : false,
                updateTime: true,
                updateGroup: false,
                remove: true,
                overrideItems: false
              }"
              :min="timelineStart || undefined"
              :max="timelineEnd || undefined"
              :on-add="addInfElement"
              :on-drop-object-on-item="addDataOnItem"
              :on-update="updateInfElement"
              :on-remove="onDeleteElement"
              :groups="currentTimelineGroups"
              :items="currentTimelineItems"
              :background-items="timelineBckItems"
              :is-loading="timelineLoading"
              :context-menu-options="timelineCtxItems"
              @context-menu-open="handleTimelineCtxOpen"
              @context-menu-clicked="handleTimelineCtxClicked"
            >
              <template v-if="$store.state.selectedEmission" #timeline-footer>
                <div
                  class="
                    column
                    p-2
                    is-aligned-center is-justified-center is-flex
                  "
                >
                  {{
                    `${$t(
                      'emission'
                    )}: ${$store.state.selectedEmission.name.slice(0, -3)}`
                  }}
                </div>
                <div
                  class="
                    column
                    p-2
                    is-aligned-center is-justified-center is-flex
                  "
                >
                  {{
                    `${$t('archivedEmission')}: ${
                      $store.state.selectedEmission.archived
                        ? $t('trueText')
                        : $t('falseText')
                    }`
                  }}
                </div>
                <div
                  class="
                    column
                    p-2
                    is-aligned-center is-justified-center is-flex
                  "
                >
                  {{
                    `${$tc('location')}: ${
                      $store.state.selectedEmission.location
                    }`
                  }}
                </div>
                <div
                  class="
                    column
                    p-2
                    is-aligned-center is-justified-center is-flex
                  "
                >
                  {{ `${$t('startDateTime')}: ${emissionDateTime}` }}
                </div>
                <div
                  class="
                    column
                    p-2
                    is-aligned-center is-justified-center is-flex
                  "
                >
                  {{ `${$t('durationLabel')}: ${emissionDuration}` }}
                </div>
              </template>
            </timeline>
          </pane>
        </splitpanes>
      </pane>
      <!-- Rgith Splitter -->
      <pane v-if="showTools" :size="showTools && showMain ? '20' : '100'">
        <b-carousel
          :arrow="arrow"
          :repeat="arrowBoth"
          :arrow-hover="arrowHover"
          :autoplay="autoPlay"
          :indicator="indicator"
          :indicator-background="indicatorBackground"
          :indicator-inside="indicatorInside"
          :indicator-mode="indicatorMode"
          :indicator-position="indicatorPosition"
          :indicator-style="indicatorStyle"
          :icon-pack="iconPack"
          :icon-prev="iconPrev"
          :icon-next="iconNext"
          :icon-size="iconSize"
          style="height: 100%"
        >
          <b-carousel-item
            v-if="
              showTools &&
              visiblePanes.length &&
              (visiblePanes.includes(1) || visiblePanes.includes(2))
            "
          >
            <div class="pt-5" style="height: 100%">
              <splitpanes horizontal>
                <pane v-show="visiblePanes.includes(1)" size="100"
                  ><elements
                /></pane>
                <pane v-show="visiblePanes.includes(2)" size="100"
                  ><elementsType
                /></pane>
              </splitpanes>
            </div>
          </b-carousel-item>
          <b-carousel-item
            v-if="
              showTools &&
              visiblePanes.length &&
              (visiblePanes.includes(3) || visiblePanes.includes(4))
            "
          >
            <div class="pt-5" style="height: 100%">
              <splitpanes horizontal>
                <pane v-show="visiblePanes.includes(3)" size="100"
                  ><transmitters
                /></pane>
                <pane v-show="visiblePanes.includes(4)" size="100"
                  ><locations
                /></pane>
              </splitpanes>
            </div>
          </b-carousel-item>
        </b-carousel>
      </pane>
    </splitpanes>
  </div>
</template>

<script>
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'
import dayjs from '~/node_modules/dayjs'
import Emissions from '@/components/Emissions'
import Elements from '@/components/Elements'
import ElementsType from '@/components/ElementsType'
import Locations from '@/components/LocationsTreeFilter'
import InfEvents from '@/components/InfEvents'
import Timeline from '@/components/Timeline'
import Transmitters from '@/components/Transmitters'
import infElementMixin from '@/mixins/infElementMixin'
import newsElementsMixin from '@/mixins/newsElementsMixin'
import timelineMixin from '@/mixins/timelineMixin'
// import complexElementMixin from '@/mixins/complexElementMixin'
import typesMixin from '@/mixins/typesMixin'
const duration = require('dayjs/plugin/duration')
dayjs.extend(duration)

export default {
  name: 'Rundown',
  components: {
    Splitpanes,
    Pane,
    Locations,
    Emissions,
    Timeline,
    InfEvents,
    Elements,
    ElementsType,
    Transmitters
    // TreeNodeSelector
  },
  mixins: [
    infElementMixin,
    newsElementsMixin,
    timelineMixin,
    // complexElementMixin,
    typesMixin
  ],
  data() {
    return {
      autoPlay: false,
      arrow: true,
      arrowBoth: false,
      arrowHover: true,
      indicator: true,
      indicatorBackground: true,
      indicatorInside: true,
      indicatorMode: 'click',
      indicatorPosition: 'is-top',
      indicatorStyle: 'is-lines',
      iconPack: 'mdi',
      iconPrev: 'arrow-left',
      iconNext: 'arrow-right',
      iconSize: '',
      emissionUpdate: false,
      showTools: true,
      visiblePanes: [1, 2, 3, 4, 5, 6, 7, 8],
      watchEmisionInterval: null,
      watchEventsInterval: null,
      timelineBckItems: []
    }
  },
  computed: {
    currentTimelineGroups() {
      return this.timelineGroups
    },
    currentTimelineItems() {
      return this.timelineLoading ? [] : this.timelineItems
    },
    showMain() {
      return this.visiblePanes.includes(6) || this.visiblePanes.includes(7)
    },
    showLeft() {
      return this.visiblePanes.includes(5)
    },
    emissionDateTime() {
      return dayjs(this.$store.state.selectedEmission.start).format(
        'DD/MM/YYYY HH:mm:ss.SSS'
      )
    },
    emissionDuration() {
      return dayjs
        .duration(this.$store.state.selectedEmission.duration)
        .format('HH:mm:ss.SSS')
    }
  },
  watch: {
    '$store.state.selectedEmission'(newVal) {
      if (newVal) {
        this.adjustTimeline(newVal)
        this.loadInfElementsByEmission()
      }
    },
    '$store.state.showToolsPanes'(newVal) {
      this.showTools = newVal
      if (newVal === false) {
        this.openBlankPage('/preview/toolPanes')
        this.$cookies.setCookie('showPanelsMenu', true)
      }
    },
    '$store.state.visiblePanes'(newVal) {
      this.visiblePanes = newVal
        ? newVal.concat(this.$store.state.visibleToolsPanes || [])
        : []
      if (!this.visiblePanes.includes(5)) {
        this.openBlankPage('/preview/emission')
        this.$cookies.setCookie('showPanelsMenu', false)

        this.watchEmisionInterval = setInterval(() => {
          const emission = this.$cookies.getCookie('selected-emission')
          if (emission) {
            this.$store.commit('updateSelectedEmission', JSON.parse(emission))
            setTimeout(() => {
              this.$cookies.deleteCookie('selected-emission')
            }, 995)
          }
        }, 1000)
      } else if (this.watchEmisionInterval) {
        clearInterval(this.watchEmisionInterval)
      }

      if (!this.visiblePanes.includes(6)) {
        this.openBlankPage('/preview/events')
        this.$cookies.setCookie('showPanelsMenu', false)

        this.watchEventsInterval = setInterval(() => {
          const update = this.$cookies.getCookie('newEventsUpdate')
          if (update) {
            this.emissionUpdate = true
            this.$cookies.deleteCookie('newEventsUpdate')
          }
        }, 1000)
      } else if (this.watchEventsInterval)
        clearInterval(this.watchEventsInterval)

      if (!this.visiblePanes.includes(7)) {
        this.openBlankPage('/preview/timeline')
        this.$cookies.setCookie('showPanelsMenu', false)
      }
    }
  },
  created() {
    if (this.$store.state.selectedEmission) {
      this.adjustTimeline(this.$store.state.selectedEmission)
      this.loadInfElementsByEmission()
    }
    this.loadDepartures()
    // this.loadTemplates()
  },
  mounted() {
    this.timelineCtx = [...this.menuOptions]
    // eslint-disable-next-line nuxt/no-globals-in-created
    const particles = document.getElementById('tsparticles')
    if (particles) particles.style = 'display: none'
  },
  beforeDestroy() {
    this.$store.commit('updateSelectedEmission', null)
    this.$store.commit('updateSelectedInfEvent', null)
    this.$cookies.deleteCookie('selected-emission')
  },
  methods: {
    adjustTimeline(emission) {
      this.$store.commit('updateSelectedInfEvent', null)
      this.timelineOffset = dayjs(emission.start).diff(
        dayjs(emission.start).hour(0).minute(0).second(0).millisecond(0)
      )
      this.$store.commit('updateTimelineOffset', this.timelineOffset)

      this.timelineStart = dayjs(emission.start)
        .hour(0)
        .minute(0)
        .second(0)
        .millisecond(0)
        .toDate()
      this.timelineEnd = dayjs(emission.end).add(-this.timelineOffset).toDate()
    },
    reloadEmissionsTree() {
      this.emissionUpdate = true
    },
    openBlankPage(route) {
      let routeUrl = route || ''
      routeUrl = this.$router.resolve({
        path: route || '/'
      })

      window.open(routeUrl.href, '_blank')
    },
    reEngageToolPane(id) {
      const indx = this.hiddenPanes.findIndex((element) => element === id)
      if (indx !== -1) this.visiblePanes.splice(indx, 1)
    },
    updateHiddenPanes(newCheck, checked) {
      if (checked) this.visiblePanes = []
      checked.forEach((element) => {
        if (element.id !== '0') this.visiblePanes.push(element.id)
      })
    },
    loadInfElementData(element) {
      return new Promise((resolve, reject) => {
        const res = this.findTimelineItem(this.currentTimelineItems, element.id)
        this.elementInCtx = res
        if (res) resolve(res)
        else reject(new Error('Item not found'))
      })
    },
    updateTimelineBkg(items) {
      this.timelineBckItems = items
    },
    checkItemAllowed(item) {
      let allowed = false
      let inTime = true
      if (item.group) {
        const str = item.group.split('-')
        if (str && !str[str.length - 1].includes(`${item.elementType}`)) {
          this.$buefy.toast.open({
            message: this.$t('noAllowedType'),
            type: 'is-warning',
            duration: 7000,
            pauseOnHover: true
          })
          allowed = false
        } else allowed = true
      }
      if (item.start) {
        const selectedEvent = this.$store.state.selectedInfEvent
        if (selectedEvent) {
          const start = dayjs(item.start)
          const eventStart = dayjs(selectedEvent.startBy).add(
            -this.timelineOffset || 0
          )

          inTime =
            (eventStart.isBefore(start) || eventStart.isSame(start)) &&
            eventStart
              .add(
                selectedEvent.durationTime || selectedEvent.duration,
                'milliseconds'
              )
              .isAfter(start)
          if (!inTime)
            this.$buefy.toast.open({
              message: this.$t('noAllowedTime'),
              type: 'is-warning',
              duration: 7000,
              pauseOnHover: true
            })
        }
      }
      return allowed && inTime
    },
    onUpdateInfElement(elements) {
      this.timelineLoading = true
      this.createTimelineItems(elements)
      const updatedItems = this.mixTimelineItems(elements, [
        ...this.timelineItems
      ])
      this.timelineItems = []
      this.timelineItems = updatedItems
      this.timelineLoading = false
    },
    mixTimelineItems(newItems, currentItems) {
      const newOnes = []
      newItems.forEach((item) => {
        let found = currentItems.find((el) => el.elementId === item.elementId)
        if (found) found = item
        else newOnes.push(item)
      })
      return currentItems.concat(newOnes)
    }
  }
}
</script>

<style lang="scss">
.carousel-items {
  height: 100%;
}
.rundown-tools {
  top: 6%;
  right: 5%;
  transform: translate(0, -50%);
  position: fixed;
  width: 100%;
  transition-duration: 200ms;
  &.is-reduced {
    div.content {
      display: none;
    }
  }
  &.is-reduced:hover {
    div.content {
      transition-duration: 200ms;
      display: inherit;
    }
  }
}
@media screen and (max-width: 1023px) {
  .rundown-tools {
    // top: 40%;
  }
}

@media screen and (min-width: 1023px) {
  .rundown-tools {
    // top: 20%;
  }
}

div.escaleta {
  div.carousel-tools {
    height: 100%;
    justify-content: center;
    align-items: center;
    section.rundown-tools-section {
      display: grid;
      justify-content: space-between;
      height: 25%;
      align-content: space-between;
    }
  }
  div.carousel-indicator.has-background.is-top {
    border-radius: 1.5rem;
    background-color: #716acab8;
  }
  div.carousel-arrow {
    padding-top: 1.4rem;
    // position: fixed;
    z-index: 1;
    .icon.has-icons-left {
      left: 0.2rem;
      top: 0%;
      transform: translateY(1%);
    }
    .icon.has-icons-right {
      right: 0rem;
      top: 0%;
      transform: translateY(1%);
    }
    &:hover .icon {
      opacity: 0.8;
    }
  }
}
</style>
<i18n>
{
  "en": {
    "placeholderSelect": "Select {key}",
    "departurePath": "Departure Path",
    "disengageTools" : "Disengage Tools",
    "engageTools" : "Engage Tools"
  },
  "es": {
    "placeholderSelect": "Seleccionar {key}",
    "departurePath": "Dirección de Salida",
    "disengageTools" : "Desacoplar Herramientas",
    "engageTools" : "Reacoplar Herramientas"
  }
}
</i18n>
