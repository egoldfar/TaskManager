<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()

const pageTitle = computed(() => {
  switch (route.name) {
    case 'dashboard':
    case undefined:
      return 'Dashboard'
    case 'tasks':
      return 'Tasks'
    case 'notes':
      return 'Notes'
    case 'goals':
      return 'Goals'
    default:
      return ''
  }
})
</script>

<template>
  <header>
    <div class="wrapper">
      <h1 v-if="pageTitle" class="header-title">
        <img src="@/assets/TaskManagerIcon.png" alt="" />{{ pageTitle }}
      </h1>
      <nav>
        <ul>
          <li><RouterLink to="/">Dashboard</RouterLink></li>
          <li><RouterLink to="/tasks">Tasks</RouterLink></li>
          <li><RouterLink to="/notes">Notes</RouterLink></li>
          <li><RouterLink to="/goals">Goals</RouterLink></li>
        </ul>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
header {
  background-color: #f8f9fa;
  padding: 0.25rem 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.wrapper {
  max-width: 1400px;
  margin: 0 auto;
}
.header-title {
  color: rgb(63, 181, 148);
  font-size: 4rem;
  font-family: 'Dancing Script', 'Brush Script MT', cursive, sans-serif;
  font-weight: 700;
  letter-spacing: 1px;
  margin-right: auto;
  margin-bottom: 3rem;
  padding-left: 2rem;
  display: flex;
  align-items: center;
}

.header-title img {
  height: 8rem;
  width: 8rem;
  margin-right: 0.5rem;
}

@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
nav {
  margin-top: -5.5rem;
}

nav ul {
  display: flex;
  justify-content: flex-end;
  text-align: right;
  color: white;
  list-style: none;
}

nav ul li a {
  color: white;
  display: inline-block;
  padding: 8px 15px;
  margin: 0 3px;
  background: #7fffd4;
  -moz-border-radius-topleft: 7px;
  -moz-border-radius-topright: 7px;
  -webkit-border-top-left-radius: 7px;
  -webkit-border-top-right-radius: 7px;
  border-top-left-radius: 7px;
  border-top-right-radius: 7px;
  -webkit-box-shadow:
    2px -2px 0px rgb(63, 181, 148),
    2px 0px 0px rgb(63, 181, 148);
  -moz-box-shadow:
    2px -2px 0px rgb(63, 181, 148),
    2px 0px 0px rgb(63, 181, 148);
  box-shadow:
    2px -2px 0px rgb(63, 181, 148),
    2px 0px 0px rgb(63, 181, 148);
}

nav a:hover {
  color: white;
  background: #4fc5a4; /* Darker on hover */
  -webkit-box-shadow:
    2px -2px 0px #7fffd4,
    2px 0px 0px #7fffd4;
  -moz-box-shadow:
    2px -2px 0px #7fffd4,
    2px 0px 0px #7fffd4;
  box-shadow:
    2px -2px 0px #7fffd4,
    2px 0px 0px #7fffd4;
}

nav a.router-link-exact-active {
  color: white;
  background: #4fc5a4; /* Darker on active state */
  -webkit-box-shadow:
    2px -2px 0px #7fffd4,
    2px 0px 0px #7fffd4;
  -moz-box-shadow:
    2px -2px 0px #7fffd4,
    2px 0px 0px #7fffd4;
  box-shadow:
    2px -2px 0px #7fffd4,
    2px 0px 0px #7fffd4;
}
</style>
