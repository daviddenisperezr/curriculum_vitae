import {createStore} from 'vuex'

const store = createStore({
    state: {
        message: 'A comerlaaaaaa',
    },
    mutations: {
        setMessage(state, newMessage) {
            state.message = newMessage
        }
    }
});

export default store

