---
to: "./pages/<%= h.changeCase.kebab(page).toLowerCase() %>/index.vue"
---
<template>
  <div class="<%= h.changeCase.kebab(page).toLowerCase() %>"></div>
</template>
<script>

export default {
  name: "<%= h.changeCase.pascal(page) %>",
  props: {},
  data() {
    return {}
  },
  methods: {}
}
</script>
<i18n>
{
  "en": {},
  "es": {}
}
</i18n>
<style lang="scss"></style>
