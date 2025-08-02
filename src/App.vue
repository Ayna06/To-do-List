<template>
   <div class="app-container">
    <HeaderComponent/>
    <main class="main-content">
      <router-view/>
    </main>
    <FooterComponent/>
  </div>
</template>

<script>
//import HomeComponent from './components/Home.vue'
import HeaderComponent from './components/header.vue'
import FooterComponent from './components/footer.vue'
//import LoginComponent from './components/login.vue'
import router from './router'

export default {
  name: 'App',
  components: {
    HeaderComponent,
    //HomeComponent,
    FooterComponent,
    //LoginComponent
  },
  router
}
</script>

<style>
/* This is a CSS comment */
/*
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
*/
</style>