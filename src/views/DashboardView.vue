<template>
  <MainLayout>
    <div class="max-w-7xl mx-auto">
      <div class="rounded-2xl p-8 mb-8 bg-gradient-to-r from-primary-600 via-blue-600 to-blue-500 text-white shadow-lg">
        <h1 class="text-3xl font-extrabold tracking-tight">Dashboard</h1>
        <p class="text-primary-100 mt-2">Overview of your account and activity</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <!-- Stats Card 1 -->
        <div class="card hover:shadow-xl transition-shadow">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500">Total Users</p>
              <p class="text-3xl font-bold text-gray-900">{{ stats.totalUsers }}</p>
            </div>
            <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Stats Card 2 -->
        <div class="card hover:shadow-xl transition-shadow">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500">Messages Sent</p>
              <p class="text-3xl font-bold text-gray-900">{{ stats.messagesCount }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Stats Card 3 -->
        <div class="card hover:shadow-xl transition-shadow">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500">Online Users</p>
              <p class="text-3xl font-bold text-gray-900">{{ onlineUsers.length }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Welcome Card -->
      <div class="card bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <h2 class="text-2xl font-bold mb-2">Welcome back, {{ authStore.user?.fullname }}! 👋</h2>
        <p class="text-primary-100">
          You're logged in as {{ authStore.user?.email }}. Explore the features below or start chatting with others.
        </p>
      </div>

      <!-- Quick Actions -->
      <div class="mt-8">
        <h2 class="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RouterLink to="/chat" class="card hover:shadow-lg transition-shadow">
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">Go to Chat</h3>
                <p class="text-sm text-gray-500">Start a conversation</p>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import MainLayout from '../components/MainLayout.vue'
import { useAuthStore } from '../stores/auth'
import api from '../services/api'

const authStore = useAuthStore()
const stats = ref({
  totalUsers: 0,
  messagesCount: 0
})
const onlineUsers = ref([])

onMounted(async () => {
  try {
    const usersRes = await api.get('/users')
    // Response shape: { success, data: { users: [...], total } }
    const allUsers = usersRes.data?.data?.users || []
    const currentUserId = authStore.user?.id
    const filtered = currentUserId ? allUsers.filter(u => u.id !== currentUserId) : allUsers
    stats.value.totalUsers = filtered.length

    const messagesRes = await api.get('/api/messages')
    stats.value.messagesCount = messagesRes.data?.count || 0

    const onlineRes = await api.get('/api/users/online')
    onlineUsers.value = onlineRes.data?.data || []
  } catch (error) {
    console.error('Error fetching stats:', error)
  }
})
</script>

