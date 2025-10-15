---
to: "./components/<%= h.changeCase.pascal(name)  %>.vue"
---
<template>
  <div class="<%= h.changeCase.kebab(name).toLowerCase() %>"></div>
</template>
<script>
  export default {
    name: "<%= h.changeCase.pascal(name) %>",
    props: {},
    data() {
        return {}
    },
    methods: {}
  }
</script>
<style lang="scss"></style>
