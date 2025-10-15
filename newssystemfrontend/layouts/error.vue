<template>
  <div class="container">
    <!-- <h1 v-if="error.statusCode === 404">Page not found</h1>
    <h1 v-else>An error occurred</h1>
    <NuxtLink to="/">Home page</NuxtLink> -->
    <h1>{{ error.message }}</h1>
  </div>
</template>

<script>
export default {
  layout: 'blog',
  props: {
    error: {
      type: Object,
      default: null
    }
  } // you can set a custom layout for the error page
}
</script>
