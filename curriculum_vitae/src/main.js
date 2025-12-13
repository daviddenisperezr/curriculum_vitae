import { createApp } from 'vue'
import FloatingVue from 'floating-vue'
import 'floating-vue/dist/style.css'

import store from './domain/store.js'
import App from './App.vue'

const app = createApp(App)

app.use(store)
app.use(FloatingVue)
app.mount('#app')