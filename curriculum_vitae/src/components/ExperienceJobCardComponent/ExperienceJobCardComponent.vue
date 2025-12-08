<template>
    <div class="card">
    <img :src="iconPath">
    <h2>{{ title }}</h2>
    <p class="card-date">{{startDate}} - {{endDate}}</p>
    <p>{{ description }}</p>
    </div>
</template>

<script>
  import cardComponentData from './ExperienceJobCardComponentData.js'
  export default cardComponentData
</script>

<style scoped src="./ExperienceJobCardComponentStyle.css"></style>
