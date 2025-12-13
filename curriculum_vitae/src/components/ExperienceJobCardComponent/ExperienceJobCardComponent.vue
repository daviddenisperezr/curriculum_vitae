<template>
    <div class="card" @mouseenter="showDescription = true" @mouseleave="showDescription = false">
      <img :src="iconPath">
      <h2>{{ title }}</h2>
      <p class="card-date">{{startDate}} - {{endDate}}</p>
      <p class="card-description">{{ description }}</p>
      <div class="description-overlay" :class="{ 'show': showDescription }">
        <div class="description-content">
          <b>Tareas: </b>{{ expirencesDescription.tasks }}<br><br>
          <b>Tecnologías y herramientas: </b>{{ expirencesDescription.skills }}<br><br>
          <b>Proyecto: </b>{{ expirencesDescription.project }}<br>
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
