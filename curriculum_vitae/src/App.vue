<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <CustomComponent/>
  <!--ExampleVueX/-->
</template>

<script>
import CustomComponent from './components/customComponent/CustomComponent.vue'
//import ExampleVueX from './components/ExampleVueX.vue'

export default {
  name: 'App',
  components: {
    CustomComponent,
    //ExampleVueX
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
