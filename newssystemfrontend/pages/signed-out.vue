<template>
  <div>
    <b-notification type="is-info" has-icon :closable="false">
      <div>
        {{ $t('logoutMssg') }}
        <a class="is-clickable" @click="goLogin">
          <b-icon icon="shield-home-outline" size="is-small" />
        </a>
        {{ $t('click') }}
      </div>
    </b-notification>
  </div>
</template>

<script>
export default {
  middleware: ['auth'],
  options: {
    auth: false
  },
  created() {
    // this.goLogin()
  },
  mounted() {
    // this.$router.push('/login')
  },
  methods: {
    goLogin() {
      this.$router.push({ path: '/login' })
    }
  }
}
</script>
<i18n>
{
  "en": {
    "logoutMssg": "You have been signed out!",
    "click": "go back to login"
  },
  "es": {
    "logoutMssg": "¡Su sesión ha sido cerrada! Click",
    "click": "para volver al login"
  }
}
</i18n>
