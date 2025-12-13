<template>
    <div class="card" @mouseenter="showDescription = true" @mouseleave="showDescription = false">
      <img :src="iconPath">
      <h2>{{ title }}</h2>
      <p class="card-date">{{startDate}} - {{endDate}}</p>
      <p>{{ description }}</p>
      <div class="description-overlay" :class="{ 'show': showDescription }">
        <div class="description-content">
          {{ expirencesDescription }}
        </div>
      </div>
    </div>
</template>

<script>
import cardComponentData from './ExperienceJobCardComponentData.js'

export default {
  ...cardComponentData,
  data() {
    return {
      showDescription: false
    }
  }
}
</script>

<style scoped src="./ExperienceJobCardComponentStyle.css"></style>
