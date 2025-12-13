<template>
  <div class="custom-component">
    <h1 v-bind:class="{ highlighted: isHighlightedEnabled }">{{ title }}</h1>
    <h2 v-if="isVisible">{{ message }}</h2>
    <button @click=toogle>toogle message</button>
    <input v-model="message"/>

    <ul>
      <li v-for="item in list" :key="item.id">{{ item.text }}</li>
    </ul>
  </div>
</template>

<script>
  import customComponentData from './CustomComponentData.js'
  export default customComponentData
</script>

<style scoped src="./CustomComponentStyle.css"></style>