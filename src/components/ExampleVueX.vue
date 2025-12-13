<template>

    <div id="app">
        <h1>{{ message }}</h1>
        <h2>'Pruebaaaa'</h2>

        <button @click="changeMessage"> Change Mensaje</button>
    </div>
    
</template>

<script>
import {mapState, mapMutations} from 'vuex';

export default {
    computed: {
        ...mapState(['message'])
    },
    methods: {
        ...mapMutations(['setMessage']),
        changeMessage() {
            this.setMessage('A ver que ondaaa!!!')
        }
    }
}
</script>
