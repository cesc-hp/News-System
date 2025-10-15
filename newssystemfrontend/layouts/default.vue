<template>
  <div id="app">
    <nav-bar-expanded :menu="menu" :app-logo="require('@/static/icon.png')">
      <template #menu-items>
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
            <b-checkbox
              v-model="visiblePanes"
              :native-value="pane.id"
              :disabled="pane.disabled"
            >
              <b-icon
                :icon="pane.icon"
                size="is-small"
                class="dropdown-item-icon text-margin"
              />
              {{ pane.name }}
            </b-checkbox>
          </b-dropdown-item>
          <b-dropdown-item
            paddingless
            aria-role="listitem"
            class="nav-bar-dropdown-menu-item mb-1"
          >
            <b-button
              type="is-text"
              style="text-decoration: none"
              :disabled="!visiblePanes.length"
              @click="$store.commit('updatePanelsState', false)"
            >
              <b-icon
                icon="view-dashboard-outline"
                size="is-small"
                class="dropdown-item-icon text-margin"
              />
              {{ $t('disengageTools') }}
            </b-button>
          </b-dropdown-item>
          <b-dropdown-item
            paddingless
            aria-role="listitem"
            class="nav-bar-dropdown-menu-item mb-1"
          >
            <b-button
              type="is-text"
              style="text-decoration: none"
              @click="$store.commit('updatePanelsState', true)"
            >
              <b-icon
                icon="developer-board"
                size="is-small"
                class="dropdown-item-icon text-margin"
              />
              {{ $t('engageTools') }}
            </b-button>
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
      visiblePanes: [5, 6, 7, 8],
      panels: [
        {
          id: 5,
          name: this.$t('emissions'),
          icon: 'television-classic'
        },
        {
          id: 6,
          name: this.$tc('event'),
          icon: 'calendar-multiple'
        },
        {
          id: 7,
          name: this.$t('rundown'),
          icon: 'chart-timeline-variant-shimmer'
        }
        // {
        //   id: 8,
        //   name: this.$t('rundownTemplates'),
        //   icon: 'television-classic'
        // }
      ]
    }
  },
  computed: {
    menu() {
      if (this.isAdmin) {
        return [
          [
            {
              label: this.$t('administration'),
              icon: 'cog',
              props: { isHoverable: true },
              items: [
                {
                  to: '/users',
                  label: this.$t('users'),
                  icon: 'account'
                },
                {
                  to: '/configuration',
                  label: this.$t('configuration'),
                  icon: 'cog'
                }
              ]
            }
          ],
          [
            {
              label: this.$t('search'),
              icon: 'magnify',
              props: { isHoverable: true },
              items: [
                {
                  to: '/person',
                  label: this.$t('person'),
                  icon: 'account-group'
                },
                {
                  to: '/location',
                  label: this.$tc('location', 2),
                  icon: 'map-marker-path'
                },
                {
                  to: '/departure',
                  label: this.$t('departure'),
                  icon: 'animation-play-outline'
                },
                {
                  to: '/resource',
                  label: this.$t('resourceE'),
                  icon: 'youtube-studio'
                }
              ]
            }
          ],
          [
            {
              label: this.$t('programs'),
              icon: 'television',
              props: { isHoverable: true },
              items: [
                {
                  to: '/news',
                  label: this.$t('news'),
                  icon: 'newspaper-variant-outline'
                },
                {
                  to: '/event',
                  label: this.$tc('event'),
                  icon: 'calendar-multiple'
                },
                {
                  to: '/emission',
                  label: this.$t('emission'),
                  icon: 'television-classic'
                },
                {
                  to: '/rundown',
                  label: this.$t('rundown'),
                  icon: 'layers-triple'
                  // isActive: true
                }
              ]
            }
          ],
          [
            {
              label: this.$t('templates'),
              icon: 'television-guide',
              props: { isHoverable: true },
              items: [
                {
                  to: '/emissionTempl',
                  label: this.$t('emissionTempl'),
                  icon: 'content-duplicate'
                },
                {
                  to: '/templates',
                  label: this.$t('rundownTemplates'),
                  icon: 'layers-triple'
                }
              ]
            }
          ],
          [
            {
              label: this.$tc('newsElements'),
              icon: 'tools',
              props: { isHoverable: true },
              items: [
                {
                  to: '/text',
                  label: this.$t('text'),
                  icon: 'text-box'
                },
                {
                  to: '/audio',
                  label: this.$tc('audio'),
                  icon: 'music'
                },
                {
                  to: '/video',
                  label: this.$tc('video'),
                  icon: 'video'
                },
                {
                  to: '/img',
                  label: this.$tc('image'),
                  icon: 'image'
                },
                {
                  to: '/elementTemplates',
                  label: this.$t('elementTempl'),
                  icon: 'layers'
                },
                {
                  to: '/complexElements',
                  label: this.$t('complexElements'),
                  icon: 'bulletin-board'
                }
              ]
            }
          ]
        ]
      } else {
        return [
          [
            {
              label: this.$t('search'),
              icon: 'magnify',
              props: { isHoverable: true },
              items: [
                {
                  to: '/person',
                  label: this.$t('person'),
                  icon: 'account-group'
                },
                {
                  to: '/location',
                  label: this.$tc('location', 2),
                  icon: 'map-marker-path'
                },
                {
                  to: '/departure',
                  label: this.$t('departure'),
                  icon: 'animation-play-outline'
                },
                {
                  to: '/resource',
                  label: this.$t('resourceE'),
                  icon: 'youtube-studio'
                }
              ]
            }
          ],
          [
            {
              label: this.$t('programs'),
              icon: 'television',
              props: { isHoverable: true },
              items: [
                {
                  to: '/news',
                  label: this.$t('news'),
                  icon: 'newspaper-variant-outline'
                },
                {
                  to: '/event',
                  label: this.$tc('event'),
                  icon: 'calendar-multiple'
                },
                {
                  to: '/emission',
                  label: this.$t('emission'),
                  icon: 'television-classic'
                },
                {
                  to: '/rundown',
                  label: this.$t('rundown'),
                  icon: 'layers-triple'
                  // isActive: true
                }
              ]
            }
          ],
          [
            {
              label: this.$t('templates'),
              icon: 'television-guide',
              props: { isHoverable: true },
              items: [
                {
                  to: '/emissionTempl',
                  label: this.$t('emissionTempl'),
                  icon: 'content-duplicate'
                },
                {
                  to: '/templates',
                  label: this.$t('rundownTemplates'),
                  icon: 'layers-triple'
                }
              ]
            }
          ],
          [
            {
              label: this.$tc('newsElements'),
              icon: 'tools',
              props: { isHoverable: true },
              items: [
                {
                  to: '/text',
                  label: this.$t('text'),
                  icon: 'text-box'
                },
                {
                  to: '/audio',
                  label: this.$tc('audio'),
                  icon: 'music'
                },
                {
                  to: '/video',
                  label: this.$tc('video'),
                  icon: 'video'
                },
                {
                  to: '/img',
                  label: this.$tc('image'),
                  icon: 'image'
                },
                {
                  to: '/elementTemplates',
                  label: this.$t('elementTempl'),
                  icon: 'layers'
                },
                {
                  to: '/complexElements',
                  label: this.$t('complexElements'),
                  icon: 'bulletin-board'
                }
              ]
            }
          ]
        ]
      }
    }
  },
  watch: {
    visiblePanes(newVal) {
      if (newVal) {
        this.panels[0].disabled = !newVal.includes(6) || !newVal.includes(7)
        this.panels[1].disabled = !newVal.includes(5) || !newVal.includes(7)
        this.panels[2].disabled = !newVal.includes(6) || !newVal.includes(5)
      }
      this.$store.commit('updateVisiblePanes', newVal)
    }
  },
  mounted() {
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
