import { reactive, computed } from '@nuxtjs/composition-api'

// Reactive 'global' variable
const state = reactive({
  node: {},
  text: '-'
})

const onNodeSelected = (node, newNode) => {
  state.node = newNode && newNode.text ? newNode : node
  if (state.node.depth === 3) {
    state.text = state.node.data.text
  }
}

// Workaround for Vue2 to make this property readonly with composition API
// It is important to compute the reactive variables to make
// them readonly. In vue 3 this step is not necessary.
const nodeSelected = computed(() => state.node)
const nodeText = computed(() => state.text)

export { nodeSelected, nodeText, onNodeSelected }
