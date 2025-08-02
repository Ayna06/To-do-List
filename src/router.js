import { createRouter, createWebHashHistory } from 'vue-router'
import HomeComponent from './components/Home.vue'
import LoginComponent from './components/login.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeComponent },
  { path: '/login', name: 'Login', component: LoginComponent }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
