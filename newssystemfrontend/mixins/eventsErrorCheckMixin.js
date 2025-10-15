import dayjs from 'dayjs'
export default {
  watch: {
    records(value) {
      if (this.eventConstants.performEventErrorCheck && !this.sorting) {
        this.eventsErrorCheck(value, this.eventConstants)
      }
    }
  },
  data() {
    return {
      overlappingCheck: true,
      sorting: false
    }
  },
  methods: {
    eventsErrorCheck(records, eventConstants) {
      records.forEach((event, index) => {
        event.hasOverlapping = false
        if (index > 0 && this.overlappingCheck) {
          const pivotEvent = records[index - 1]
          this.checkOverlap(pivotEvent, event, eventConstants)
        }

        if (
          event[eventConstants.eventTitle] &&
          event[eventConstants.eventTitle].length <= 0
        )
          event.hasInvalidDescriptorLength = true
        else if (
          event[eventConstants.eventTitle] &&
          event[eventConstants.eventDescription] &&
          (
            event[eventConstants.eventTitle] +
            event[eventConstants.eventDescription]
          ).length >= 250
        )
          event.hasInvalidDescriptorLength = true
        else event.hasInvalidDescriptorLength = false

        if (typeof event[eventConstants.eventDuration] === 'object') {
          if (
            Object.keys(event[eventConstants.eventDuration]).includes(
              'totalDays'
            ) &&
            Object.keys(event[eventConstants.eventDuration]).includes(
              'totalHours'
            )
          ) {
            event.hasDurationOver24 =
              event[eventConstants.eventDuration].totalDays > 0 &&
              event[eventConstants.eventDuration].totalHours > 23
            event.hasNegativeDuration =
              event[eventConstants.eventDuration].totalDays < 0 ||
              event[eventConstants.eventDuration].totalHours < 0
          }
        }

        if (typeof event[eventConstants.eventDuration] === 'string') {
          if (event[eventConstants.eventDuration].length > 0) {
            event.hasDurationOver24 =
              parseInt(event[eventConstants.eventDuration].split(':')[0], 10) >
              23
            event.hasNegativeDuration =
              event[eventConstants.eventDuration][0] === '-'
          }
        }
      })
    },
    sortEventsByDate(events, eventConstants) {
      this.sorting = true
      events.sort(
        (a, b) =>
          dayjs(a[eventConstants.eventInitialDate]) -
          dayjs(b[eventConstants.eventInitialDate])
      )
      this.sorting = false
    },
    checkOverlap(pivotEvent, event, eventConstants) {
      const list = [pivotEvent, event]
      this.sortEventsByDate(list, eventConstants)
      const pivotEndDate = dayjs(list[0][eventConstants.eventEndDate])
      const eventDate = dayjs(list[1][eventConstants.eventInitialDate])

      if (pivotEndDate.isValid() && eventDate.isValid()) {
        list[1].hasOverlapping = pivotEndDate.isAfter(eventDate)
      } else list[1].hasOverlapping = true

      list[0].hasOverlapping = list[0].hasOverlapping || list[1].hasOverlapping
    }
  }
}
