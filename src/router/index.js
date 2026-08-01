import { createRouter, createWebHistory } from 'vue-router';
import Detail from '../components/Detail.vue';
import Parent from '../components/Parent.vue';

const routers = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: Parent
        },
        {
            path: '/detail/:id',
            component: Detail
        }
    ]
})
export default routers;