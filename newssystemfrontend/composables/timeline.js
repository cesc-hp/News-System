import { reactive, computed } from '@nuxtjs/composition-api'

// Reactive 'global' variable
const state = reactive({
  focused: ''
})

const onFocus = (timelineId) => {
  state.focused = timelineId || null
}

const timelineFocused = computed(() => state.focused)

export { timelineFocused, onFocus }
