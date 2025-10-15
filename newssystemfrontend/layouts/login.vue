<template>
  <div id="app-login">
    <nuxt />
    <footer-bar :app-name="appName" :app-version="appVersion" />
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      appName: this.$config.appName,
      appVersion: this.$config.appVersion,
      isAdmin: false
    }
  },
  computed: {},
  beforeDestroy() {
    document.documentElement.classList.remove('overflow-hidden')
  },
  mounted() {
    document.documentElement.classList.add('overflow-hidden')
    if (this.$auth.$state.loggedIn === true) {
      this.isAdmin = this.$auth.$state.user.role.includes('Admin')
    }
  }
}
</script>
