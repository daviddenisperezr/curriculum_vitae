export default {
  name: 'CustomComponent',
  data() {
    return {
      title: "Aprendiendo Vue.js",
      message: 'Deficion de arquitectura de archivos',
      isVisible: true,
      isHighlightedEnabled: false,
      list:[
        {id: 1, text: "soy el four"},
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