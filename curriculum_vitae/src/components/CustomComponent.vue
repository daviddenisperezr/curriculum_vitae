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

export default {
  name: 'CustomComponent',
  data() {
    return {
      title: "Aprendiendo Vue.js",
      message: 'A comerlaaaaaa',
      isVisible: true,
      isHighlightedEnabled: false,
      list:[
        {id: 1, text: "soy el one"},
        {id: 2, text: "soy el two"},
        {id: 3, text: "soy el tree"},
      ]
    }
  },
  methods: {
    toogle() {
        this.isHighlightedEnabled = !this.isHighlightedEnabled
    }
  }
}

</script>

<style scoped>

.custom-component {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin: 10px 0;
}

.highlighted {
  color: burlywood;
}
</style>