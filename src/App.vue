<template>
  <div id="app" class="min-h-screen">
    <RouterView />
    <NotificationToast />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'
import NotificationToast from './components/NotificationToast.vue'

const authStore = useAuthStore()

onMounted(() => {
  // Check if user is already logged in
  const token = localStorage.getItem('token')
  if (token) {
    authStore.setToken(token)
    authStore.fetchCurrentUser()
  }
})
</script>

<style scoped>
#app {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
</style>

