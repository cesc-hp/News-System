import { reactive, computed } from '@nuxtjs/composition-api'

// Reactive 'global' variable
const state = reactive({
  elements: [
    { text: 'Video básico', id: 1, color: '#FC8181' },
    // { text: 'Texto básico', id: 2, color: '#99c68e' },
    // { text: 'Texto twitter', id: 3, color: '#C2B280' },
    { text: 'Generador', id: 4, color: '#F6AD55' },
    // { text: 'Título + Texto básico', id: 5, color: '#95b9' },
    { text: 'Info cinta', id: 6, color: '#68D391' }
    // { text: 'Texto telepronter', id: 7, color: '#deb887' }
    // { text: 'Room H', id: 8, color: '#3090C7' },
    // { text: 'Room I', id: 9, color: '#98AFC7' },
    // { text: 'Room J', id: 10, color: '#778899' }
  ],
  events: [
    {
      Id: 1,
      Subject: 'Video básico',
      Description: 'Video básico...',
      StartTime: new Date(2021, 3, 29, 9, 0),
      EndTime: new Date(2021, 3, 29, 9, 3),
      EscaletaId: 1
    },
    {
      Id: 2,
      Subject: 'Generador',
      Description: 'Generador...',
      StartTime: new Date(2021, 3, 29, 9, 0),
      EndTime: new Date(2021, 3, 29, 9, 2),
      EscaletaId: 4
    },
    {
      Id: 3,
      Subject: 'Info cinta',
      Description: 'Info cinta...',
      StartTime: new Date(2021, 3, 29, 9, 0, 0),
      EndTime: new Date(2021, 3, 29, 9, 0, 30),
      EscaletaId: 6
    }
  ]
})

// Workaround for Vue2 to make this property readonly with composition API
// It is important to compute the reactive variables to make
// them readonly. In vue 3 this step is not necessary.
const elementsData = computed(() => state.elements)
const eventsData = computed(() => state.events)

export { elementsData, eventsData }
