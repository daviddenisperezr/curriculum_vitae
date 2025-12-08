import RoundedImageComponent from '../RoundedImageComponent/RoundedImageComponent.vue';

export default {
    name: 'ProfileCardComponent',
    components: {
        RoundedImageComponent
    },
    props: {
        personalInformation: {
            type: Object,
            required: true,
            default: () => ({})
        },
        address: {
            type: Object,
            required: true,
            default: () => ({})
        },
        links: {
            type: Object,
            required: true,
            default: () => ({})
        },
        profileImage: {
            type: String,
            required: true
        }
    }
}