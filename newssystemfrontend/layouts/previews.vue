<template>
  <div id="app">
    <nav-bar-expanded :menu="menu" :app-logo="require('@/static/icon.png')">
      <template v-if="showPanelsMenu" #menu-items>
        <b-dropdown
          :triggers="['hover']"
          :mobile-modal="false"
          aria-role="list"
          class="nav-bar-dropdown-menu condensed custom-dropdown"
        >
          <template #trigger>
            <nav-bar-menu class="nav-bar-dropdown-menu-trigger ml-0 mr-0">
              <b-icon
                icon="developer-board"
                size="is-small"
                class="is-flex mr-2"
              />{{ $t('tools') }}
            </nav-bar-menu>
          </template>
          <b-dropdown-item
            v-for="(pane, index) in panels"
            :key="index"
            paddingless
            aria-role="listitem"
            class="nav-bar-dropdown-menu-item mb-1 px-2"
          >
            <b-checkbox v-model="visiblePanes" :native-value="pane.id">
              <b-icon
                :icon="pane.icon"
                size="is-small"
                class="dropdown-item-icon text-margin"
              />
              {{ pane.name }}
            </b-checkbox>
          </b-dropdown-item>
        </b-dropdown>
      </template>
    </nav-bar-expanded>
    <nuxt />

    <footer-bar :app-name="appName" :app-version="appVersion" />
  </div>
</template>

<script>
import { NavBarExpanded } from 'premium-tesh-ui-lib'
export default {
  name: 'App',
  components: { NavBarExpanded },
  data() {
    return {
      appName: this.$config.appName,
      appVersion: this.$config.appVersion,
      isAdmin: false,
      visiblePanes: [1, 2, 3, 4],
      panels: [
        {
          id: 1,
          name: this.$tc('newsElements'),
          icon: 'tools'
        },
        {
          id: 2,
          name: this.$tc('newsElementsTypes', 2),
          icon: 'tools'
        },
        {
          id: 3,
          name: this.$tc('emissor', 2),
          icon: 'account-multiple'
        },
        {
          id: 4,
          name: this.$tc('location', 2),
          icon: 'map-marker-path'
        }
      ],
      showPanelsMenu: true
    }
  },
  computed: {
    menu() {
      return []
    }
  },
  watch: {
    visiblePanes(newVal) {
      this.$store.commit('updateVisibleTools', newVal)
    },
    '$auth.$state.loggedIn'(newVal) {
      if (!newVal) this.$router.push({ path: '/login' })
    }
  },
  mounted() {
    this.showPanelsMenu = this.$cookies.getCookie('showPanelsMenu')
    this.showPanelsMenu = this.showPanelsMenu === 'true'
    if (this.$auth.$state.loggedIn) {
      // document.documentElement.classList.add('has-aside-left')
      document.documentElement.classList.add('has-aside-mobile-transition')
      document.documentElement.classList.add('has-navbar-fixed-top')
      document.documentElement.classList.add('has-aside-expanded')
    }
    if (this.$auth.$state.loggedIn && this.$auth.$state.user.roles) {
      this.isAdmin = this.$auth.$state.user.roles.includes('Administrator')
    }
  },
  methods: {
    menuClick(item) {
      if (item.action && item.action === 'dark-mode-toggle') {
        this.$store.commit('darkModeToggle')
      }
    }
  }
}
</script>
