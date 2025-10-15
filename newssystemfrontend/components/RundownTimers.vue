<template>
  <div class="rundown-timers is-inline-flex">
    <b-tooltip
      :label="$t('currentTime')"
      type="is-primary is-light"
      position="is-bottom"
      class="mr-4"
    >
      <TimeComponent
        :editable="false"
        :inline="true"
        :is-required="false"
        :enable-seconds="false"
        :value="currentTime"
        :disabled="true"
        hour-format="12"
        class="timer-only-clock is-time-exact"
      />
    </b-tooltip>
    <b-tooltip
      :label="$t('adviableTime')"
      type="is-primary is-light"
      position="is-bottom"
      class="ml-4"
    >
      <TimeComponent
        :editable="false"
        :inline="true"
        :is-required="false"
        :enable-seconds="true"
        :value="Math.abs(emissionAviableTime)"
        :disabled="true"
        class="timer-only-clock is-time-exact"
        :class="{
          'timer-is-below': emissionAviableTime < 0,
          'timer-is-upper': emissionAviableTime > 0
        }"
      />
    </b-tooltip>
  </div>
</template>
<script>
import { TimeComponent } from 'premium-tesh-ui-lib'
import dayjs from 'dayjs'
const signalr = require('@microsoft/signalr')

export default {
  name: 'RundownTimers',
  components: { TimeComponent },
  props: {
    emissionAviableTime: {
      type: [Number],
      default: 0
    }
  },
  data() {
    return {
      timeInterval: null,
      serverResyncInterval: null,
      cTime: new Date()
    }
  },
  computed: {
    currentTime() {
      return this.$store.state.serverTime || this.cTime
    }
  },
  created() {
    this.resyncServerTime()
  },
  mounted() {
    this.serverResyncInterval = setInterval(() => {
      this.resyncServerTime()
    }, 60000 * 5)
  },
  beforeDestroy() {
    if (this.timeInterval) clearInterval(this.timeInterval)
    if (this.serverResyncInterval) clearInterval(this.serverResyncInterval)
  },
  methods: {
    resyncServerTime() {
      try {
        const connection = new signalr.HubConnectionBuilder()
          .withUrl(
            `${this.$store.state.APP_BASE_URL}${this.$store.state.API_DATA_PREFIX}/Notifications`
          )
          .configureLogging(signalr.LogLevel.Information)
          .build()

        connection
          .start()
          .then(() => {
            connection.invoke('GetCurrentTime')
          })
          .catch((error) => {
            // eslint-disable-next-line no-console
            console.log(error)
          })

        connection.on('UpdatedTime', (hour, minutes, seconds) => {
          let st = dayjs().hour(hour).minute(minutes).second(seconds)
          this.cTime = st.toDate()
          // Refresh internal Date-Time timer
          if (this.timeInterval) clearInterval(this.timeInterval)
          this.timeInterval = setInterval(() => {
            st = dayjs(this.cTime).add(1000)
            this.cTime = st.toDate()
            if (st.second() === 0) {
              this.$store.commit('updateServerTime', this.cTime)
            }
          }, 999)
          if (st.isValid()) this.$store.commit('updateServerTime', st.toDate())

          setTimeout(() => {
            connection.stop().catch((err) => {
              // eslint-disable-next-line no-console
              console.log(err)
            })
          }, 10000)
        })
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error)
      }
    }
  }
}
</script>
<style lang="scss">
div.rundown-timers {
  .timer-only-clock {
    div.field-label {
      display: none;
    }
    div.field {
      span.control.is-colon:last-child {
        width: 0;
        padding-right: 0;
      }
      div.timepicker.control {
        div.dropdown-content {
          padding: 0;
          span.select {
            height: 2.2em;
            select {
              height: auto;
              padding-bottom: 0.3rem;
            }
          }
          .control.is-colon {
            line-height: normal;
            padding-top: 0.2rem;
          }
        }
      }
    }
    &.is-time-exact {
      div.timepicker.control {
        background-color: #7a7a7a;
        select {
          background-color: white;
        }
      }
    }
    &.timer-is-below {
      div.timepicker.control {
        background-color: #f14668;
        select {
          background-color: #f14668;
          color: white;
        }
      }
    }
    &.timer-is-upper {
      div.timepicker.control {
        background-color: #48c78e;
        select {
          background-color: #48c78e;
          color: white;
        }
      }
    }
  }
}
</style>
<i18n>
{
  "en": {
    "currentTime": "Current Time",
    "adviableTime": "Adviable Time"
  },
  "es": {
    "currentTime": "Hora Actual",
    "adviableTime": "Tiempo Disponible"
  }
}
</i18n>
