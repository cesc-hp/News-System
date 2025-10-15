import {
  TextComponent,
  SwitchComponent,
  SelectComponent,
  DynamicForm,
  TimeComponent
} from 'premium-tesh-ui-lib'
import InputSuggestComponent from '@/components/InputSuggestComponent'

export default {
  data() {
    return {
      StepOutlineEventForm: {
        stepOutlineId: {
          type: null,
          default: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          },
          save: (v) => (v ? parseInt(v) : v)
        },
        eventId: {
          type: SelectComponent,
          default: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            optionItems: [],
            optionName: 'name',
            optionId: 'id',
            label: this.$tc('event'),
            placeholder: this.$t('placeholderSelect', {
              key: this.$tc('event').toLowerCase()
            })
              .replace('s', '')
              .replace('s', ''),
            expanded: true
          }
        },
        eventStateId: {
          type: SelectComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('stateLabel'),
            expanded: true,
            placeholder: this.$t('placeholder', {
              key: this.$t('stateLabel').toLowerCase()
            }),
            optionId: 'id',
            optionName: 'name',
            optionItems: []
          }
        },
        duration: {
          type: TimeComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('durationLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('durationLabel').toLowerCase()
            }),
            showClearButton: true,
            position: 'is-top-right'
          },
          save: (v) => {
            return (
              v.getHours() * 3600000 +
              v.getMinutes() * 60000 +
              v.getSeconds() * 1000 +
              0
            )
          }
        }
      },
      CreateEventForm: {
        eventName: {
          type: TextComponent,
          default: '',
          show: false,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('nameLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('nameLabel').toLowerCase()
            })
          }
        }
      },
      EventForm: {
        id: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        name: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('nameLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('nameLabel').toLowerCase()
            })
          }
        },
        newsId: {
          type: SelectComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('newsTextLabel'),
            expanded: true,
            placeholder: this.$t('placeholderSelect', {
              key: this.$t('newsTextLabel').toLowerCase()
            }),
            optionId: 'id',
            optionName: 'text',
            optionItems: []
          }
        },
        firstEmissionId: {
          type: SelectComponent,
          default: null,
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('emissionLabel'),
            expanded: true,
            placeholder: this.$t('placeholderSelect', {
              key: this.$t('emissionLabel').toLowerCase()
            }),
            optionId: 'id',
            optionName: 'name',
            optionItems: [],
            isRequired: false
          }
        }
      },
      ImportEventsForm: {
        fromEmissionId: {
          type: InputSuggestComponent,
          default: null,
          value: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            optionName: 'name',
            optionId: 'id',
            label: this.$t('emission'),
            placeholder: this.$t('placeholderSelect', {
              key: this.$t('emission').toLowerCase()
            }),
            expanded: true,
            dataUrl: '/Emission',
            minLengthToShowList: 0
          },
          save: (v) => {
            return v ? v.id : v
          }
        },
        toEmissionId: {
          type: null,
          default: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          },
          save: () =>
            this.$store.state.selectedEmission &&
            parseInt(this.$store.state.selectedEmission.id)
        },
        eventId: {
          type: InputSuggestComponent,
          default: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            optionName: 'name',
            optionId: 'id',
            label: this.$tc('event'),
            placeholder: this.$t('placeholderSelect', {
              key: this.$tc('event').toLowerCase()
            })
              .replace('s', '')
              .replace('s', ''),
            expanded: true,
            dataUrl: `/Event`,
            minLengthToShowList: 1
          },
          save: (v) => {
            return v ? v.id : v
          }
        },
        copyOrMove: {
          type: SwitchComponent,
          default: false,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: false,
            label: this.$t('move', { element: '' }),
            expanded: true,
            trueObject: {
              value: true,
              label: '',
              tooltip: this.$t('move', { element: '' })
            },
            falseObject: {
              value: false,
              label: '',
              tooltip: this.$t('copy', { element: '' })
            }
          },
          save: (v) => (v ? 1 : 0)
        }
      },
      eventMenuOptions: [
        {
          id: 'addEvent',
          icon: 'calendar-multiple',
          name: this.$t('add', { element: this.$tc('event') }),
          url: '/StepOutlineEvents',
          form: 'StepOutlineEventForm'
        },
        {
          id: 'createEvent',
          icon: 'message-plus-outline',
          name: this.$t('create', { element: this.$tc('event') }),
          url: '/StepOutlineEvents/Event',
          form: 'CreateEventForm'
        },
        {
          id: 'importEvent',
          icon: 'calendar-import',
          name: this.$t('importEvents')
        }
      ],
      events: [],
      emissionTime: 0
    }
  },
  computed: {
    eventStateUrl() {
      return `/EventState`
    },
    newsUrl() {
      return `/News`
    }
  },
  mounted() {
    this.mountCreateForm()
    this.$watch(
      () => {
        if (this.$store.state.selectedEmission !== null) {
          return this.$store.state.selectedEmission
        } else {
          return this.$store.state.selectedTemplate
        }
      },
      (newVal) => {
        this.loadData()
      }
    )
  },
  watch: {
    'ImportEventsForm.fromEmissionId.value'(newVal) {
      if (newVal) {
        this.ImportEventsForm.eventId['field-input'].minLengthToShowList = 0
        this.ImportEventsForm.eventId[
          'field-input'
        ].dataUrl = `/Event?filters=firstEmissionId==${newVal.id}`
      }
    }
  },
  methods: {
    async loadData() {
      this.isLoading = true
      await this.$axios
        .get(this.getBasePath)
        .then((response) => {
          this.StepOutlineEventForm.stepOutlineId.value =
            response.data.stepOutlineId
          this.events = response.data.events
          this.emissionTime = response.data.diffTime
        })
        .finally(() => {
          this.isLoading = false
          this.selectedEvent = null
          this.timelineItemsList = []
          const temp = [...this.events]
          this.$emit('update-bkg-events', this.createTimelineBckItems(temp))
        })
    },
    loadStates() {
      this.$axios
        .get(this.eventStateUrl)
        .then((response) => {
          response.data.forEach((element) => {
            element.name = this.$t(element.name)
          })
          this.infEventsDefs.headers[1].render.props.optionItems = response.data
          this.StepOutlineEventForm.eventStateId['field-input'].optionItems =
            response.data
          this.filterForm.InfEventFilter.form.EventStateId[
            'field-input'
          ].optionItems = response.data
          this.infEventsDefs.headers[1].filter.filterForm.TextFilter.form.EventStateId[
            'field-input'
          ].optionItems = response.data
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: `Error: ${error.message}`,
            type: 'is-danger'
          })
        })
    },
    async loadNews() {
      await this.$axios
        .get(this.newsUrl)
        .then((response) => {
          this.EventForm.newsId['field-input'].optionItems =
            response.data.results
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: `Error: ${error.message}`,
            type: 'is-danger'
          })
        })
    },
    async loadEvents() {
      await this.$axios
        .get(this.eventsUrl)
        .then((response) => {
          this.StepOutlineEventForm.eventId['field-input'].optionItems =
            response.data.results
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: `Error: ${error.message}`,
            type: 'is-danger'
          })
        })
    },
    addEvent(option) {
      this.clearField(this.StepOutlineEventForm)
      this.clearField(this.CreateEventForm)
      this.clearField(this.EventForm)
      if (
        this.$store.state.selectedEmission ||
        this.$store.state.selectedTemplate
      ) {
        if (option.id === 'addEvent') {
          this.CreateEventForm.eventName['field-wrapper'].style =
            'display: inline'
          this.EventForm.newsId['field-wrapper'].style = 'display: inline'
          this[option.form].eventId.optionItems = this.events
        }

        if (option.id === 'editEvent') {
          this[option.form].eventName['field-wrapper'].style = 'display: none'
          this[option.form].eventName['field-input'].isRequired = false
          this.EventForm.newsId['field-wrapper'].style = 'display: none'
          this.EventForm.newsId['field-input'].isRequired = false
        }

        this.$buefy.modal.open({
          parent: this,
          component: DynamicForm,
          props: {
            form: this[option.form],
            cardTitle: this.$t('cardTitle'),
            cardSubtitle: option.name,
            submitUrl: option.url,
            editionMode: false,
            isInModal: true,
            locale: this.$i18n.locale
          },
          events: {
            'form-saved': () => {
              this.loadData()
              // if (option.id === 'addEvent') {
              this.$emit('updated-emissions-events')
              this.$cookies.setCookie('newEventsUpdate', true)
              // }
            }
          },
          hasModalCard: true,
          trapFocus: true,
          canCancel: ['escape', 'x']
        })
      } else {
        this.$buefy.toast.open({
          message: this.$t('noEmissionWarn'),
          type: 'is-warning',
          duration: 7000,
          pauseOnHover: true
        })
      }
    },
    createEvent(option) {
      this.clearField(this.StepOutlineEventForm)
      this.clearField(this.CreateEventForm)
      this.clearField(this.EventForm)
      // this[option.form].index['field-wrapper'].style = 'display: inline'
      this[option.form].eventName['field-wrapper'].style = 'display: inline'
      this.EventForm.newsId['field-wrapper'].style = 'display: inline'
      if (
        this.$store.state.selectedEmission ||
        this.$store.state.selectedTemplate
      ) {
        this.addEvent(option)
        this.StepOutlineEventForm.stepOutlineId.value =
          (this.$store.state.selectedEmission &&
            this.$store.state.selectedEmission.id) ||
          (this.$store.state.selectedTemplate &&
            this.$store.state.selectedTemplate.id)
      } else {
        this.$buefy.toast.open({
          message: this.$t('noEmissionWarn'),
          type: 'is-warning',
          duration: 7000,
          pauseOnHover: true
        })
      }
    },
    editEvent(option, record) {
      this.CreateEventForm.eventName['field-wrapper'].style = 'display: none'
      this.CreateEventForm.eventName['field-input'].isRequired = false
      this.EventForm.newsId['field-wrapper'].style = 'display: none'
      this.EventForm.newsId['field-input'].isRequired = false

      this.EventForm.id.value = record.record.id
      this.StepOutlineEventForm.eventStateId.value = record.record.eventStateId
      this.StepOutlineEventForm.duration.value = record.record.duration

      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.CreateEventForm,
          cardTitle: this.$t('edit', { element: this.$tc('event') }),
          submitUrl: '/StepOutlineEvents',
          editionMode: true,
          isInModal: true,
          locale: this.$i18n.locale
        },
        events: {
          'form-saved': this.loadData
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    renameKey(obj, oldkey, newkey) {
      // check if old key = new key
      if (oldkey !== newkey) {
        Object.defineProperty(
          obj,
          newkey, // modify old key
          Object.getOwnPropertyDescriptor(obj, oldkey) // fetch description from object
        )
        delete obj[oldkey] // delete old key
      }
    },
    async handleMenuClicked(option) {
      if (option.id === 'addEvent') {
        await this.loadEvents()
        this.addEvent(option)
      } else if (option.id === 'createEvent') {
        if (
          this.$store.state.selectedEmission ||
          this.$store.state.selectedTemplate
        )
          this.createEvent(option)
        else
          this.$buefy.toast.open({
            message: this.$t('noEmissionWarn'),
            type: 'is-danger'
          })
      } else if (option.id === 'importEvent') {
        if (
          this.$store.state.selectedEmission ||
          this.$store.state.selectedTemplate
        )
          this.importEvents()
        else
          this.$buefy.toast.open({
            message: this.$t('noEmissionWarn'),
            type: 'is-danger'
          })
      }
    },
    mountCreateForm() {
      Object.assign(
        this.CreateEventForm,
        this.StepOutlineEventForm,
        this.EventForm
      )
      delete this.CreateEventForm.eventId
      // delete this.CreateEventForm.id
      delete this.CreateEventForm.name
      this.renameKey(this.CreateEventForm, 'newsId', 'eventNewsId')
      this.renameKey(
        this.CreateEventForm,
        'firstEmissionId',
        'eventFirstEmissionId'
      )
    },
    clearField(form) {
      for (const field in form) {
        if (field !== 'stepOutlineId') form[field].value = null
      }
    },
    importEvents() {
      if (this.$store.state.selectedEmission) {
        this.$buefy.modal.open({
          parent: this,
          component: DynamicForm,
          props: {
            form: this.ImportEventsForm,
            cardSubtitle: this.$t('importEvents'),
            cardTitle: this.$t('cardTitle'),
            submitUrl: `/StepOutlineEvents/Event`,
            editionMode: false,
            isInModal: true,
            locale: this.$i18n.locale,
            preventSubmit: true
          },
          events: {
            onSubmit: this.importInfEvents
          },
          hasModalCard: true,
          trapFocus: true,
          canCancel: ['escape', 'x']
        })
      } else {
        this.$buefy.toast.open({
          message: this.$t('noEmissionWarn'),
          type: 'is-warning'
        })
      }
    },
    importInfEvents(requestPayload) {
      this.$axios
        .post(
          `/StepOutlineEvents/Event/${requestPayload.eventId}/${requestPayload.copyOrMove}/From/${requestPayload.fromEmissionId}/To/${requestPayload.toEmissionId}`
        )
        .then(() => {
          this.loadData()
          this.$buefy.toast.open({
            message: this.$t(`${requestPayload.copyOrMove ? 'move' : 'copy'}`, {
              element: 'OK'
            }),
            type: 'is-success'
          })
          this.$emit('updated-emissions-events')
          this.$cookies.setCookie('newEventsUpdate', true)
        })
        .catch((error) => {
          let mssg = ''
          if (error.toString().includes('400'))
            mssg = this.$t('eventDuplicatedError')
          else mssg = this.$t('genericError')
          this.$buefy.toast.open({
            message: mssg,
            type: 'is-danger'
          })
        })
    },
    setRowStateStyle(row) {
      if (row.eventStateId === 1) return 'state-is-success'
      else if (row.eventStateId === 2) return 'state-is-warning'
      else if (row.eventStateId === 3) return 'state-is-danger'
      else if (row.eventStateId === 4) return 'state-is-info is-light'
    }
  }
}
