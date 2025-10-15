<template>
  <card-component class="splitter-card timeline-card" title="?">
    <div :id="timelineId" style="height: 100%"></div>
    <b-loading
      :active.sync="isLoading"
      :is-full-page="false"
      :can-cancel="false"
    ></b-loading>
    <template slot="header-extra-content">
      <!-- Context Menu -->
      <context-menu
        v-if="contextMenuOptions && contextMenuOptions.length"
        id="timeline-context-menu"
        :options="contextMenuOptions"
        :open="ctxOpen"
        @ctx-close="ctxOpen = false"
        @optionClicked="handleMenuClicked"
      />
      <!-- Left zoom and movement options -->
      <div class="timeline-grader m-2" style="display: inline">
        <span
          class="timeline-grader__button"
          @mousedown="moveLeft"
          @mouseup="stopActions"
          @mouseleave="stopActions"
        >
          <b-icon icon="chevron-left"> </b-icon>
        </span>
        <span
          class="timeline-grader__button"
          @mousedown="zoomOut"
          @mouseup="stopActions"
          @mouseleave="stopActions"
        >
          <b-icon icon="minus"> </b-icon>
        </span>
        <!-- <b-field style="width: 30%">
          <b-slider
            v-model="grader"
            :min="0"
            :max="10"
            aria-label="Fan"
            :tooltip="false"
          >
          </b-slider>
        </b-field> -->
        <span
          class="timeline-grader__button"
          @mousedown="zoomIn"
          @mouseup="stopActions"
          @mouseleave="stopActions"
        >
          <b-icon icon="plus"> </b-icon>
        </span>
        <span
          class="timeline-grader__button"
          @mousedown="moveRight"
          @mouseup="stopActions"
          @mouseleave="stopActions"
        >
          <b-icon icon="chevron-right"> </b-icon>
        </span>
      </div>
      <!-- Center timeline options -->
      <div
        class="timeline-grader m-2"
        style="display: flex; justify-content: center"
      >
        <span class="timeline-grader__button" @click="timeline.zoomOut(1)">
          <b-icon icon="magnify-minus-outline"> </b-icon>
        </span>
        <span class="timeline-grader__button" @click="timeline.fit()">
          <b-icon icon="view-array-outline"> </b-icon>
        </span>
        <span class="timeline-grader__button" @click="timeline.zoomIn(1)">
          <b-icon icon="magnify-plus-outline"> </b-icon>
        </span>
      </div>
      <!-- Right movement options -->
      <div
        class="timeline-grader m-2 is-flex"
        style="justify-content: flex-end"
      >
        <span class="timeline-grader__button" @click="moveToTime(startTime)">
          <b-icon icon="arrow-collapse-left"> </b-icon>
        </span>
        <span class="timeline-grader__button" @click="moveToTime(middleTime)">
          <b-icon icon="format-horizontal-align-center"> </b-icon>
        </span>
        <span class="timeline-grader__button" @click="moveToTime(finishTime)">
          <b-icon icon="arrow-collapse-right"> </b-icon>
        </span>
      </div>
    </template>
    <template #footer>
      <div class="columns is-multiline px-2" style="width: 100%">
        <slot name="timeline-footer" />
      </div>
    </template>
  </card-component>
</template>

<script>
import { DataSet, Timeline } from 'vis-timeline/standalone'
import { ContextMenu } from 'premium-tesh-ui-lib'
import dayjs from 'dayjs'
import { onFocus, timelineFocused } from '@/composables/timeline'
export default {
  name: 'Timeline',
  components: { ContextMenu },
  props: {
    editable: {
      type: [Boolean, Object],
      default: () => {
        return {
          add: true,
          updateTime: true,
          updateGroup: false,
          remove: true,
          overrideItems: false
        }
      }
    },
    rollingMode: {
      type: Object,
      default: () => {
        return {
          follow: false
        }
      }
    },
    groups: {
      type: Array,
      default: () => []
    },
    items: {
      type: Array,
      default: () => []
    },
    backgroundItems: {
      type: Array,
      default: () => []
    },
    locale: {
      type: String,
      default: 'es'
    },
    // Max zoom in milliseconds
    zoomMax: {
      type: Number,
      default: 82_800_000
    },
    // Min zoom in milliseconds
    zoomMin: {
      type: Number,
      default: 1_000
    },
    // Min date posible for Timeline
    min: {
      type: Date,
      default: () => new Date(new Date().setHours(0, 0, 0))
    },
    // Max date posible for Timeline
    max: {
      type: Date,
      default: () => new Date(new Date().setHours(23, 59, 59))
    },
    groupOrder: {
      type: String,
      default: 'content'
    },
    timelineOrientation: {
      type: String,
      default: 'both'
    },
    timelineId: {
      type: String,
      default: 'timeline-container'
    },
    onAdd: {
      type: Function,
      default: (item, callback) => {
        callback(item.content ? item : null)
      }
    },
    onUpdate: {
      type: Function,
      default: (item, callback) => {
        callback(item.content ? item : null)
      }
    },
    onRemove: {
      type: Function,
      default: (item, callback) => {
        callback(item.content ? item : null)
      }
    },
    onDropObjectOnItem: {
      type: Function,
      default: () => {}
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    contextMenuOptions: {
      type: Array,
      default: null
    }
  },
  setup() {
    return { onFocus }
  },
  data() {
    return {
      grader: 0,
      timelineGroups: [],
      subGroups: [],
      timelineItems: [],
      timeline: undefined,
      itemsInFocus: null,
      stopTimelineAction: 0,
      ctxOpen: false
    }
  },
  computed: {
    timelineOptions() {
      return {
        zoomMax: this.zoomMax,
        zoomMin: this.zoomMin,
        editable: this.editable,
        locale: this.locale,
        groupOrder: this.groupOrder,
        orientation: this.timelineOrientation,
        showCurrentTime: false,
        groupHeightMode: 'fixed',
        type: 'range',
        zoomable: false,
        showMajorLabels: true,
        format: {
          majorLabels: {
            millisecond: 'HH:mm:ss',
            second: 'HH:mm',
            minute: '',
            hour: '',
            weekday: '',
            day: '',
            week: '',
            month: '',
            year: ''
          }
        },
        min: this.min,
        max: this.max,
        onAdd: this.onAdd,
        onUpdate: this.onUpdate,
        onDropObjectOnItem: this.onDropObjectOnItem,
        onRemove: this.onRemove
      }
    },
    timelineFocused() {
      return timelineFocused.value
    },
    systemElementTypes() {
      return this.$store.state.elementTypes
    },
    selectedEmission() {
      return this.$store.state.selectedEmission
    },
    startTime() {
      const d = dayjs(this.min || null).startOf('date')
      return d.toDate()
    },
    middleTime() {
      const st = dayjs(this.min || null)
      const end = dayjs(this.max || null)
      const dif = end.diff(st)

      return dif && st.isValid()
        ? st.add(dif / 2).toDate()
        : dayjs().hour(12).minute(0).second(0).toDate()
    },
    finishTime() {
      const d = this.max
        ? dayjs(this.max)
        : dayjs(this.min || null).endOf('date')
      return d.toDate()
    },
    hasItems() {
      return (
        (this.timelineItems && this.timelineItems.length > 0) ||
        this.items.length > 0
      )
    }
  },
  watch: {
    grader(newVal, oldValue) {
      if (newVal > oldValue) {
        this.timeline.zoomIn(newVal > 10 || newVal < 0 ? 0.5 : 0.1 * newVal)
      } else {
        this.timeline.zoomOut(
          newVal > 10 || newVal < 0 ? 0.5 : 0.1 * (10 - newVal)
        )
      }
    },
    items(newVal) {
      try {
        this.timeline.setItems(
          new DataSet(
            newVal ? newVal.concat(this.backgroundItems || []) : newVal
          )
        )
        setTimeout(() => {
          this.timeline.redraw()
          this.timeline.fit()
        }, 500)
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error)
        this.$buefy.toast.open({
          message: this.$t('duplicatedItemErr'),
          type: 'is-danger'
        })
      }
    },
    backgroundItems(newVal) {
      if (newVal && newVal.length) {
        this.timeline.setItems([])
        try {
          this.timeline.setItems(
            new DataSet(this.items ? this.items.concat(newVal) : newVal)
          )
          this.timeline.fit()
        } catch (error) {
          // eslint-disable-next-line no-console
          console.log(error)
          this.$buefy.toast.open({
            message: this.$t('duplicatedItemErr'),
            type: 'is-danger'
          })
        }
      }
    },
    groups(newVal) {
      try {
        this.timeline.setGroups(new DataSet(newVal))
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error)
      }
    },
    editable(newVal) {
      this.timeline.setOptions(this.timelineOptions)
    },
    min(newVal) {
      this.timeline.setOptions(this.timelineOptions)
    },
    max(newVal) {
      this.timeline.setOptions(this.timelineOptions)
    }
  },
  beforeDestroy() {
    if (this.timelineId && this.timelineFocused) {
      window.removeEventListener('keydown', this.handlerKeydown)
      document
        .getElementById(this.timelineId)
        .removeEventListener('click', this.setFocusedTimeline)
    }
  },
  mounted() {
    const container = document.getElementById(this.timelineId)
    // Create a DataSet (allows two way data-binding)
    const items = new DataSet(this.items)
    const groups = new DataSet(this.groups)
    this.$watch(
      () => {
        return this.$store.state.elementTypes
      },
      (newVal) => {
        this.customElTypesColors(newVal)
      }
    )

    // Create a Timeline
    this.timeline = new Timeline(container, items, groups, this.timelineOptions)
    this.timeline.on('select', (properties) => {
      this.focus(properties.items)
    })
    if (this.contextMenuOptions)
      this.timeline.on('contextmenu', (props) => {
        // alert('Right click!')
        props.event.preventDefault()
        const evProps = this.timeline.getEventProperties(props.event)
        this.ctxOpen = !this.ctxOpen
        this.$emit('context-menu-open', evProps)
      })
    window.addEventListener('keydown', this.handlerKeydown)
    container.addEventListener('click', this.setFocusedTimeline)
  },
  methods: {
    itemUpdated(item) {},
    setFocusedTimeline() {
      onFocus(this.timelineId)
    },
    focus(ids) {
      if (
        !this.itemsInFocus ||
        this.itemsInFocus.toString() !== ids.toString()
      ) {
        this.itemsInFocus = ids
        this.timeline.focus(ids)
      }
    },
    handlerKeydown(evt) {
      if (this.timelineId === this.timelineFocused)
        if (evt.key === 'ArrowRight') {
          this.move(1)
        } else if (evt.key === 'ArrowLeft') {
          this.move(-1)
        } else if (evt.key === '+') this.timeline.zoomIn(1)
        else if (evt.key === '-') this.timeline.zoomOut(1)
    },
    move(percentage) {
      const range = this.timeline.getWindow()
      const interval = range.end - range.start

      this.timeline.setWindow({
        start: range.start.valueOf() + interval * percentage,
        end: range.end.valueOf() + interval * percentage
      })
    },
    addElementTooltip(element, types) {
      if (element.elementType) {
        element.title = `code: ${
          types.filter((type) => type.id === element.elementType)[0].code
        }
        duration: ${element.estimatedTime}
        start: ${element.pietaje}`
      }
    },
    customGroupsColors(groups) {
      const styles = []
      groups.forEach((group) => {
        group.className = `${group.id}`
        const rule = [
          `div.${group.id} div.vis-item:not(.vis-point)`,
          [
            'background-color',
            `#${Math.floor(Math.random() * 2 ** 24)
              .toString(16)
              .padStart(6, '0')}`
          ]
        ]
        styles.push(rule)
      })
      this.addStylesheetRules(styles)
    },
    customElTypesColors(types) {
      const styles = []
      if (types && Array.isArray(types))
        types.forEach((type) => {
          // item.className = `${type.id}-${type.name}`
          const rule = [
            `div.vis-item:not(.vis-point).${type.name}${type.id}`,
            ['background', `${type.color}`]
          ]
          styles.push(rule)
        })
      if (styles.length > 0) this.addStylesheetRules(styles)
    },
    addStylesheetRules(rules) {
      const styleEl = document.createElement('style')

      // Append <style> element to <head>
      document.head.appendChild(styleEl)

      // Grab style element's sheet
      const styleSheet = styleEl.sheet
      // Add CSS Rule
      rules.forEach((rule, i) => {
        let j = 1
        const selector = rule[0]
        let propStr = ''
        // If the second argument of a rule is an array of arrays, correct our variables.
        if (Array.isArray(rule[1][0])) {
          rule = rule[1]
          j = 0
        }

        for (let pl = rule.length; j < pl; j++) {
          const prop = rule[j]
          propStr +=
            prop[0] + ': ' + prop[1] + (prop[2] ? ' !important' : '') + ';\n'
        }

        // Add CSS Rule
        styleSheet.insertRule(
          selector + '{' + propStr + '}',
          styleSheet.cssRules.length
        )
      })
    },
    zoomIn() {
      this.stopTimelineAction = setInterval(() => {
        this.timeline.zoomIn(0.4)
      }, 100)
    },
    zoomOut() {
      this.stopTimelineAction = setInterval(() => {
        this.timeline.zoomOut(0.4)
      }, 100)
    },
    moveLeft() {
      this.stopTimelineAction = setInterval(() => {
        this.move(-0.2)
      }, 100)
    },
    moveRight() {
      this.stopTimelineAction = setInterval(() => {
        this.move(0.2)
      }, 100)
    },
    stopActions() {
      if (this.stopTimelineAction) window.clearInterval(this.stopTimelineAction)
    },
    moveToTime(time) {
      this.timeline.moveTo(time)
    },
    handleMenuClicked(item) {
      this.$emit('context-menu-clicked', item)
    }
  }
}
</script>
