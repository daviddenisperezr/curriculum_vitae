export default {
  name: 'CardComponent',
  props: {
    title: {
      type: String,
      required: true
    },
    startDate: {
       type: String,
       required: true 
    },
    endDate: {
      type: String,
      default: 'Actualidad'
    },
    description: {
      type: String,
      required: true
    },
    iconPath: {
      type: String,
      default: ''
    },
    expirencesDescription: {
      type: Object,
      required: true,
      default: () => ({})
    }
  }
}