import { reactive, computed } from '@nuxtjs/composition-api'

// Reactive 'global' variable
const state = reactive({
  locationNode: {},
  locationText: '-'
})

const onNodeSelected = (node, newNode) => {
  state.locationNode = newNode && newNode.text ? newNode : node
  // if (state.locationNode.depth === 3)
  if (state.locationNode) {
    state.locationText = state.locationNode.text || state.locationNode.data.text
  } else {
    state.locationText = ''
  }
}

// Workaround for Vue2 to make this property readonly with composition API
// It is important to compute the reactive variables to make
// them readonly. In vue 3 this step is not necessary.
const nodeSelected = computed(() => state.locationNode)
const nodeText = computed(() => state.locationText)

const nodeTags = computed(() => {
  const tags = []
  const node = nodeSelected.value
  if (node.data)
    Object.keys(node.data).forEach((element) => {
      if (typeof node.data[element] === 'object') {
        tags.push(node.data[element].tags)
      }
    })
  return tags
})

export { nodeSelected, nodeText, onNodeSelected, nodeTags }
