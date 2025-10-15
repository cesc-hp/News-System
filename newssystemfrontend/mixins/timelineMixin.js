import dayjs from 'dayjs'
export default {
  data() {
    return {
      filterDeparture: '',
      departures: [],
      timelineGroups: [],
      timelineItems: [],
      timelineLoading: false,
      timelineCtx: [],
      timelineCtxEvProps: null,
      timelineStart: null,
      timelineEnd: null,
      timelineOffset: 0
    }
  },
  computed: {
    departuresUrl() {
      return this.filterDeparture && this.filterDeparture !== ''
        ? `/Departure/${this.filterDeparture}`
        : `/Departure`
    },
    elementsForStepOutlineUrl() {
      const event = this.$store.state.selectedInfEvent
      return event
        ? `/ElementsForStepOutlineEvent/${event.id}`
        : `/ElementsForStepOutlineEvent`
    },
    elementsForStepOutlineByEmissionUrl() {
      const emission = this.$store.state.selectedEmission
      return emission
        ? `/ElementsForStepOutlineEvent/ByEmission/${emission.id}`
        : ''
    },
    timelineCtxItems() {
      return this.timelineCtx
    }
  },
  methods: {
    loadDepartures() {
      this.timelineLoading = true
      this.$axios
        .get(this.departuresUrl)
        .then((response) => {
          this.departures = response.data.results
          this.createTimelineGroups(this.departures)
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
          this.timelineLoading = false
        })
    },
    loadInfElements() {
      this.timelineLoading = true
      if (
        this.timelineGroups.length ||
        this.$store.state.timelineDepartureselineGroups
      )
        this.$axios
          .get(this.elementsForStepOutlineUrl)
          .then((response) => {
            this.timelineItems = response.data.elementForEvents
            this.createTimelineItems(this.timelineItems)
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
      else this.timelineLoading = false
    },
    loadInfElementsByEmission() {
      this.timelineLoading = true
      // if (this.timelineGroups.length > 0)
      this.$axios
        .get(this.elementsForStepOutlineByEmissionUrl)
        .then((response) => {
          this.timelineItems = response.data.elementForEvents
          this.createTimelineItems(this.timelineItems)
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
    createTimelineGroups(departures) {
      departures.forEach((departure) => {
        const group = {}
        group.id = `${departure.id}`
        group.content = departure.name
        group.subgroupStack = true
        group.visible = !departure.isRestrictionSealed
        group.name = departure.name
        group.emissionResources = departure.emissionResources
        group.isRestrictionSealed = departure.isRestrictionSealed

        if (
          departure.newsElementTypes &&
          departure.newsElementTypes.length > 0
        ) {
          group.nestedGroups = []
          departure.newsElementTypes.forEach((elementType) => {
            const subgroup = {}
            subgroup.id = `${departure.id}-${elementType.elementId}`
            subgroup.content = elementType.name
            // subgroup.className = 'subgroup-container'
            // Add elementType item data to group
            subgroup.isSubgroup = true
            subgroup.name = elementType.name
            subgroup.elementType = elementType.id
            subgroup.visible = !group.isRestrictionSealed

            group.nestedGroups.push(subgroup.id)
            this.timelineGroups.push(subgroup)
          })
        }
        this.timelineGroups.push(group)
      })
      this.$store.commit('updateTimelineDepartures', this.timelineGroups)
    },
    createTimelineItems(infElements) {
      infElements.forEach((infElement) => {
        // Content could be any HTML
        infElement.content =
          infElement.thumbnail && infElement.thumbnail !== ''
            ? `<div><img src="${infElement.thumbnail}"><span>${infElement.elementName}</span></div>`
            : infElement.elementName
        infElement.group = `${infElement.departureId}${
          infElement.elementType ? `-${infElement.elementType}` : ''
        }`
        infElement.type = 'range'
        const elTypeData = this.getElementTypeData(infElement.elementType)
        infElement.title = `<ul><li>${this.$t('nameLabel')}: ${
          infElement.elementName && infElement.elementName.length > 10
            ? infElement.elementName.substr(0, 10) + '...'
            : infElement.elementName
        }</li><li>${this.$t('code')}: ${elTypeData.code}</li><li>${this.$t(
          'durationLabel'
        )}: ${this.millisecondsToDateStr(
          infElement.estimatedTime || 0
        )}</li><li>${this.$t('start')}: ${
          infElement.pietaje
        }</li><li>${this.$tc('event', 2)}: ${
          infElement.eventName && infElement.eventName.length > 10
            ? infElement.eventName.substr(0, 10) + '...'
            : infElement.eventName
        }</li><li>${this.$tc('emissor')}: ${infElement.personName}</li></ul>`
        infElement.className = `${elTypeData.name}${infElement.elementType}`
        // Add Informative Element related data
        const t = infElement.pietaje.split(':')
        const date = infElement.startBy
          ? dayjs(infElement.startBy).add(-this.timelineOffset || 0)
          : dayjs()
              .hour(parseInt(t[0]))
              .minute(parseInt(t[1]))
              .second(parseInt(t[2]))

        infElement.start = date.toString() || '00:00:00'
        infElement.end = dayjs(infElement.start)
          .add(infElement.estimatedTime, 'millisecond')
          .toString()
      })
    },
    createTimelineBckItems(infEvents) {
      const items = []
      infEvents.forEach((infEvent) => {
        const item = {}
        item.type = 'background'
        item.start =
          dayjs(infEvent.startBy)
            .add(-this.$store.state.timelineOffset || 0)
            .format('YYYY-MM-DDTHH:mm:ss.SSS') || '00:00:00'
        item.end = dayjs(item.start)
          .add(infEvent.duration || infEvent.estimatedTime || 0, 'millisecond')
          .format('YYYY-MM-DDTHH:mm:ss.SSS')

        item.content = `${this.$tc('event', 2)}: ${infEvent.index} - ${
          infEvent.eventName.length > 10
            ? infEvent.eventName.substr(0, 10) + '...'
            : infEvent.eventName
        }`
        item.className = this.getEventStateClass(infEvent.eventStateId)
        items.push(item)
      })
      return items
    },
    getElementTypeData(id) {
      const types = this.$store.state.elementTypes
      return types ? types.filter((type) => type.id === id)[0] : {}
    },
    millisecondsToDateStr(ms) {
      const duration = dayjs.duration(ms)
      return duration.format('HH:mm:ss')
    },
    addDataOnItem(objectData, item) {
      if (item) {
        objectData.content = objectData.elementName || item.content
        Object.assign(item.data, objectData)
      }
    },
    updateTimelineItems(items) {
      this.timelineLoading = true
      this.createTimelineItems(items)
      this.timelineItems = []
      this.timelineItems = items
      this.timelineLoading = false
    },
    handleTimelineCtxOpen(eventProps) {
      if (eventProps && eventProps.group) {
        this.timelineCtxEvProps = eventProps
        const g = eventProps.group.split('-')
        if (g && g.length > 1) {
          if (eventProps && eventProps.item && parseInt(g[g.length - 1]) < 4) {
            this.timelineCtxEvProps = eventProps
            this.timelineCtx = this.$store.state.selectedInfEvent
              ? this.menuOptions.concat({
                  id: 'view',
                  icon: 'eye',
                  name: this.$t('view', {
                    element: null
                  })
                })
              : [
                  {
                    id: 'view',
                    icon: 'eye',
                    name: this.$t('view', {
                      element: null
                    })
                  }
                ]
          } else {
            this.timelineCtx = this.$store.state.selectedInfEvent
              ? [...this.menuOptions]
              : []
          }

          this.timelineCtxItems.forEach((option) => {
            option.disabled =
              !g[g.length - 1].includes(option.id) &&
              option.id !== 'view' &&
              option.id !== 'edit'
          })
        }
      }
    },
    handleTimelineCtxClicked(option) {
      console.log(option)
      if (option) {
        const item = { ...option }
        if (item.name) delete item.name
        item.start = this.timelineCtxEvProps.time
        item.end = dayjs(item.start).add(5, 'minute').toDate()
        item.group = this.timelineCtxEvProps.group

        if (typeof option.id === 'number') {
          item.elementType = option.id

          // Init Media Info form
          this.filtersDefs.form.MediaInfo.form.MediaType.value =
            item.elementType
          if (item.elementType !== 3)
            this.filtersDefs.form.MediaProps.form.Duration[
              'field-wrapper'
            ].style = ''
          else
            this.filtersDefs.form.MediaProps.form.Duration[
              'field-wrapper'
            ].style = 'display: none;'

          this.addNewElement(
            this.menuOptions[item.id ? item.id - 1 : 0],
            item,
            this.addTimelineItem
          )
        } else {
          const str = item.group.split('-')
          item.id = this.timelineCtxEvProps.item
          if (item.group && typeof item.group === 'string')
            item.elementType = parseInt(str[str.length - 1])

          const optionInfo = { ...this.getDataFromType(item) }
          optionInfo.mode = option.id

          if (optionInfo.mode === 'view') {
            // Visualize medias of given type
            if (item.elementType < 4) {
              optionInfo.readonlyMode = false
              optionInfo.form = 'VisualizationForm'
            } else optionInfo.readonlyMode = true
          } else if (optionInfo.mode === 'edit') {
            optionInfo.readonlyMode = false
          }
          this.ctxActionOnInfElement(item, optionInfo)
        }
      }
    },
    addTimelineItem(item) {
      console.log(item)
      if (this.timelineItems && Array.isArray(this.timelineItems)) {
        const elTypeData = this.getElementTypeData(item.elementType)
        item.title = elTypeData.code
          ? `${this.$t('code')}: ${elTypeData.code}`
          : item.elementName
        item.className = `${elTypeData.name}${item.elementType}`
        this.timelineItems.push(item)
      }
    },
    findTimelineItem(items, id) {
      return Array.isArray(items) ? items.find((item) => item.id === id) : null
    },
    getEventStateClass(eventState) {
      if (eventState === 1) return 'state-is-success'
      else if (eventState === 2) return 'state-is-warning'
      else if (eventState === 3) return 'state-is-danger'
      else if (eventState === 4) return 'state-is-info is-light'
    }
  }
}
