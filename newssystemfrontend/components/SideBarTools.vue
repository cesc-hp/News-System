<template>
  <b-sidebar
    v-model="open"
    :position="position"
    :mobile="mobile"
    :expand-on-hover="expandOnHover"
    :reduce="showReduced"
    :delay="expandWithDelay"
    :type="type"
    :right="right"
    class="custom-side-bar"
    :class="{
      'is-reduced': showReduced,
      'icon-only': showReduced && iconOnlyIfReduced
    }"
  >
    <div class="p-1 head">
      <div class="block is-flex mb-2">
        <img v-if="sideBarImage" :src="sideBarImage" alt="Side Bar Image" />
        <b-button
          v-else
          type="is-ghost"
          :class="sideBarButtonClass"
          @click="
            sideBarButtonAction
              ? sideBarButtonAction
              : (showReduced = !showReduced)
          "
        >
          <b-icon :icon="sideBarIcon" :custom-size="sideBarIconSize"
        /></b-button>
      </div>
      <div class="content fadeIn animated slow">
        <slot name="side-bar-contents"></slot>
      </div>
    </div>
  </b-sidebar>
</template>

<script>
export default {
  name: 'SideBarTools',
  props: {
    position: {
      type: String,
      default: 'fixed'
    },
    mobile: {
      type: String,
      default: 'reduce'
    },
    expandWithDelay: {
      type: Number,
      default: 0
    },
    expandOnHover: {
      type: Boolean,
      default: false
    },
    reduced: {
      type: Boolean,
      default: true
    },
    type: {
      type: String,
      default: 'is-dark'
    },
    sideBarButtonClass: {
      type: String,
      default: 'cog'
    },
    sideBarButtonAction: {
      type: Function,
      default: null
    },
    sideBarIcon: {
      type: String,
      default: 'cog'
    },
    sideBarIconSize: {
      type: String,
      default: 'mdi-24px'
    },
    sideBarImage: {
      type: String,
      default: null
    },
    right: {
      type: Boolean,
      default: false
    },
    iconOnlyIfReduced: {
      type: Boolean,
      default: false
    },
    isOpen: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      showReduced: false,
      open: true
    }
  },
  watch: {
    reduced(newVal) {
      this.showReduced = newVal
    },
    showReduced(newVal) {
      this.$emit('sidebar-reduced', newVal)
    },
    isOpen(newVal) {
      this.open = newVal
    },
    open(newVal) {
      if (newVal) this.$emit('sidebar-opened')
    }
  },
  created() {
    this.showReduced = this.reduced
  }
}
</script>

<style lang="scss">
$primary-color: #7957d5;
.b-sidebar.custom-side-bar {
  z-index: 999;
  .sidebar-content {
    width: auto;
    border-radius: 0.8rem;
    &.is-dark {
      > div.head {
        > div.block {
          justify-content: center;
          > button span.icon {
            color: $primary-color;
          }
        }
        > div.content > .menu-list {
          list-style: none;
          margin-left: 1.2em;
        }
      }
    }
    div.content {
      > .menu-list {
        .is-disabled {
          cursor: not-allowed;
        }
        .is-disabled:hover {
          color: gray;
        }
      }
    }
  }
}
@media screen and (max-width: 1023px) {
  .b-sidebar {
    .sidebar-content {
      transition-duration: 200ms;
      &.is-mini-mobile {
        &:not(.is-mini-expand),
        &.is-mini-expand:not(:hover):not(.is-mini-delayed) {
          .menu-list {
            li {
              a {
                span:nth-child(2) {
                  display: none;
                }
              }
              ul {
                padding-left: 0;
                li {
                  a {
                    display: inline-block;
                  }
                }
              }
            }
          }
          .menu-label:not(:last-child) {
            margin-bottom: 0;
          }
        }
      }
    }
  }
}
@media screen and (min-width: 1024px) {
  .b-sidebar {
    .sidebar-content {
      transition-duration: 200ms;
      &.is-mini {
        &:not(.is-mini-expand),
        &.is-mini-expand:not(:hover):not(.is-mini-delayed) {
          .menu-list {
            li {
              a {
                span:nth-child(2) {
                  display: none;
                }
              }
              ul {
                padding-left: 0;
                li {
                  a {
                    display: inline-block;
                  }
                }
              }
            }
          }
          .menu-label:not(:last-child) {
            margin-bottom: 0;
          }
        }
      }
    }
  }
}
.is-mini-expand {
  .menu-list a {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
