import GSTC from 'gantt-schedule-timeline-calendar'
import { reactive, computed } from '@nuxtjs/composition-api'
import { today, yesterday } from '~/composables/dates'

// Reactive 'global' variable
const state = reactive({
  grades: ['second', 'minute'],
  gradeSelected: 0,
  rows: [
    {
      id: '1',
      label: 'Video básico'
    },
    {
      id: '2',
      label: 'Generador'
    },
    {
      id: '3',
      label: 'Info cinta'
    }
  ],
  items: [
    {
      id: '1',
      label: 'Video básico',
      rowId: '1',
      time: {
        start: GSTC.api.date(`${yesterday()}T23:59:50`).valueOf(),
        end: GSTC.api.date(`${today()}T00:00:30`).valueOf()
      }
    },
    {
      id: '2',
      label: 'Generador',
      rowId: '2',
      time: {
        start: GSTC.api.date(`${today()}T00:00:00`).valueOf(),
        end: GSTC.api.date(`${today()}T00:0:50`).valueOf()
      }
    },
    {
      id: '3',
      label: 'Info cinta',
      rowId: '3',
      time: {
        start: GSTC.api.date(`${today()}T00:00:10`).valueOf(),
        end: GSTC.api.date(`${today()}T00:00:20`).valueOf()
      }
    }
  ],
  columns: [
    // {
    //   id: 'id',
    //   label: 'ID',
    //   data: ({ row }) => GSTC.api.sourceID(row.id), // show original id (not internal GSTCID)
    //   sortable: ({ row }) => Number(GSTC.api.sourceID(row.id)), // sort by id converted to number
    //   width: 80,
    //   header: {
    //     content: 'ID'
    //   }
    // },
    {
      id: 'label',
      data: 'label',
      sortable: 'label',
      isHTML: false,
      width: 230,
      header: {
        content: 'Elementos'
      }
    }
  ],
  minutesGrade: [
    // Hours
    [
      {
        zoomTo: 100, // we want to display this format for all zoom levels until 100
        period: 'hour',
        periodIncrement: 1,
        // format({ timeStart }) {
        //   return timeStart.format('HH:mm DD MMMM YYYY') // full list of formats: https://day.js.org/docs/en/display/format
        // }
        format({ timeStart, vido }) {
          return vido.html`<div><span style="margin-right:12px;">${timeStart.format(
            'HH:mm:ss'
          )}</span><span style="color: #ccc;">${timeStart.format(
            'DD-MM-YYYY'
          )}</span></div>` // full list of formats: https://day.js.org/docs/en/display/format
        }
      }
    ],
    // Minutes
    [
      {
        zoomTo: 100, // we want to display this format for all zoom levels until 100
        period: 'minute',
        periodIncrement: 15,
        main: true,
        // format({ timeStart, vido }) {
        //   return vido.html`<div style="text-align:center;">${timeStart.format(
        //     'HH:mm'
        //   )}</div>` // full list of formats: https://day.js.org/docs/en/display/format
        // }
        format({ timeStart }) {
          return ''
        }
      }
    ]
  ],
  secondsGrade: [
    // Minutes
    [
      {
        zoomTo: 100, // we want to display this format for all zoom levels until 100
        period: 'minute',
        periodIncrement: 1,
        // format({ timeStart }) {
        //   return timeStart.format('HH:mm DD MMMM YYYY') // full list of formats: https://day.js.org/docs/en/display/formats
        // }
        format({ timeStart, vido }) {
          return vido.html`<div style="text-align:center;"><span style="margin-right:12px;">${timeStart.format(
            'HH:mm:ss'
          )}</span><span style="color: #ccc;">${timeStart.format(
            'DD-MM-YYYY'
          )}</span></div>` // full list of formats: https://day.js.org/docs/en/display/format
        }
      }
    ],
    // Seconds
    [
      {
        zoomTo: 100, // we want to display this format for all zoom levels until 100
        period: 'second',
        periodIncrement: 20,
        main: true,
        // format({ timeStart, vido }) {
        //   return vido.html`<div style="text-align:center;">${timeStart.format(
        //     'HH:mm:ss'
        //   )}</div>` // full list of formats: https://day.js.org/docs/en/display/format
        // }
        format({ timeStart }) {
          return ''
        }
      }
    ]
  ],
  secondsTime: {
    zoom: 8,
    period: 'second',
    from: GSTC.api.date(`${yesterday()}T23:59:00`).startOf('minute').valueOf(),
    to: GSTC.api.date(`${today()}T00:00:00`).endOf('hour').valueOf()
  },
  minutesTime: {
    zoom: 13,
    from: GSTC.api.date(`${today()}T00:00:00`).startOf('hour').valueOf(),
    to: GSTC.api.date(`${today()}T00:00:00`).endOf('day').valueOf()
  }
})

// Workaround for Vue2 to make this property readonly with composition API
// It is important to compute the reactive variables to make
// them readonly. In vue 3 this step is not necessary.
const gradeSelectedValue = computed(() => state.gradeSelected)
const gradeSelectedName = computed(() => state.grades[state.gradeSelected])
// const gradeList = computed(() => state.grades)
// const gradeCount = computed(() => state.grades.length)
const rowsFromDb = computed(() => state.rows)
const itemsFromDb = computed(() => state.items)
const columnsFromDb = computed(() => state.columns)
const secondsGradeOption = computed(() => state.secondsGrade)
const minutesGradeOption = computed(() => state.minutesGrade)
const secondsTimeOption = computed(() => state.secondsTime)
const minutesTimeOption = computed(() => state.minutesTime)
const chartOptions = {
  second: computed(() => {
    return {
      items: GSTC.api.fromArray(itemsFromDb.value),
      calendarLevels: secondsGradeOption.value,
      time: secondsTimeOption.value
    }
  }),
  minute: computed(() => {
    return {
      items: GSTC.api.fromArray(itemsFromDb.value),
      calendarLevels: minutesGradeOption.value,
      time: minutesTimeOption.value
    }
  })
}

const minusGrade = () => {
  if (state.gradeSelected > 0) state.gradeSelected = state.gradeSelected - 1
}

const plusGrade = () => {
  if (state.gradeSelected < 1) state.gradeSelected = state.gradeSelected + 1
}

const changeGrade = (value) => {
  if (value >= 0 && value <= 1) {
    if (value !== state.gradeSelected) {
      state.gradeSelected = value
    }
  }
}

const getChartOptions = () => {
  return chartOptions[state.grades[state.gradeSelected]]
}

const gstcConfig = (TimelinePointer, Selection, ItemResizing, ItemMovement) => {
  return {
    licenseKey:
      '====BEGIN LICENSE KEY====\nXOfH/lnVASM6et4Co473t9jPIvhmQ/l0X3Ewog30VudX6GVkOB0n3oDx42NtADJ8HjYrhfXKSNu5EMRb5KzCLvMt/pu7xugjbvpyI1glE7Ha6E5VZwRpb4AC8T1KBF67FKAgaI7YFeOtPFROSCKrW5la38jbE5fo+q2N6wAfEti8la2ie6/7U2V+SdJPqkm/mLY/JBHdvDHoUduwe4zgqBUYLTNUgX6aKdlhpZPuHfj2SMeB/tcTJfH48rN1mgGkNkAT9ovROwI7ReLrdlHrHmJ1UwZZnAfxAC3ftIjgTEHsd/f+JrjW6t+kL6Ef1tT1eQ2DPFLJlhluTD91AsZMUg==||U2FsdGVkX1/SWWqU9YmxtM0T6Nm5mClKwqTaoF9wgZd9rNw2xs4hnY8Ilv8DZtFyNt92xym3eB6WA605N5llLm0D68EQtU9ci1rTEDopZ1ODzcqtTVSoFEloNPFSfW6LTIC9+2LSVBeeHXoLEQiLYHWihHu10Xll3KsH9iBObDACDm1PT7IV4uWvNpNeuKJc\npY3C5SG+3sHRX1aeMnHlKLhaIsOdw2IexjvMqocVpfRpX4wnsabNA0VJ3k95zUPS3vTtSegeDhwbl6j+/FZcGk9i+gAy6LuetlKuARjPYn2LH5Be3Ah+ggSBPlxf3JW9rtWNdUoFByHTcFlhzlU9HnpnBUrgcVMhCQ7SAjN9h2NMGmCr10Rn4OE0WtelNqYVig7KmENaPvFT+k2I0cYZ4KWwxxsQNKbjEAxJxrzK4HkaczCvyQbzj4Ppxx/0q+Cns44OeyWcwYD/vSaJm4Kptwpr+L4y5BoSO/WeqhSUQQ85nvOhtE0pSH/ZXYo3pqjPdQRfNm6NFeBl2lwTmZUEuw==\n====END LICENSE KEY====',
    plugins: [TimelinePointer(), Selection(), ItemResizing(), ItemMovement()],
    list: {
      columns: {
        data: GSTC.api.fromArray(columnsFromDb.value)
      },
      rows: GSTC.api.fromArray(rowsFromDb.value)
    },
    chart: getChartOptions().value
  }
}

const minuteState = (currentConfig) => {
  currentConfig.time.zoom = 13
  currentConfig.period = 'minute'
  currentConfig.calendarLevels = minutesGradeOption.value
  currentConfig.time.from = GSTC.api
    .date(`${today()}T00:00:00`)
    .startOf('hour')
    .valueOf()
  currentConfig.time.to = GSTC.api
    .date(`${today()}T00:00:00`)
    .endOf('day')
    .valueOf()
  return currentConfig
}

const secondState = (currentConfig) => {
  currentConfig.time.zoom = 8
  currentConfig.period = 'second'
  currentConfig.calendarLevels = secondsGradeOption.value
  currentConfig.time.from = GSTC.api
    .date(`${yesterday()}T23:59:00`)
    .startOf('minute')
    .valueOf()
  currentConfig.time.to = GSTC.api
    .date(`${today()}T00:00:00`)
    .endOf('hour')
    .valueOf()
  return currentConfig
}

const updateState = () => {
  // console.log('gradeSelectedName.value :>> ', gradeSelectedName.value)
  if (gradeSelectedName.value === 'minute') return minuteState
  if (gradeSelectedName.value === 'second') return secondState
}

export {
  gradeSelectedValue,
  // gradeList,
  // gradeCount,
  changeGrade,
  minusGrade,
  plusGrade,
  gstcConfig,
  updateState
}
