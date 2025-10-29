<template>
  <MainLayout>
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Friends</h1>
          <p class="text-gray-600 mt-1">Manage your connections and chat privately</p>
        </div>
      </div>

      <!-- Tabs -->
      <div class="mb-6">
        <div class="flex space-x-2 border-b border-gray-200">
          <button
            @click="activeTab = 'friends'"
            class="px-6 py-3 font-medium text-sm transition-colors"
            :class="activeTab === 'friends' 
              ? 'text-primary-600 border-b-2 border-primary-600' 
              : 'text-gray-600 hover:text-gray-900'"
          >
            Friends ({{ friends.length }})
          </button>
          <button
            @click="activeTab = 'pending'"
            class="px-6 py-3 font-medium text-sm transition-colors"
            :class="activeTab === 'pending' 
              ? 'text-primary-600 border-b-2 border-primary-600' 
              : 'text-gray-600 hover:text-gray-900'"
          >
            Pending Requests ({{ pendingRequests.length }})
          </button>
          <button
            @click="activeTab = 'sent'"
            class="px-6 py-3 font-medium text-sm transition-colors"
            :class="activeTab === 'sent' 
              ? 'text-primary-600 border-b-2 border-primary-600' 
              : 'text-gray-600 hover:text-gray-900'"
          >
            Sent Requests ({{ sentRequests.length }})
          </button>
          <button
            @click="activeTab = 'users'"
            class="px-6 py-3 font-medium text-sm transition-colors"
            :class="activeTab === 'users' 
              ? 'text-primary-600 border-b-2 border-primary-600' 
              : 'text-gray-600 hover:text-gray-900'"
          >
            Find Friends
          </button>
        </div>
      </div>

      <!-- Friends Tab -->
      <div v-if="activeTab === 'friends'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="friend in friends" :key="friend.userId" class="card group hover:shadow-lg transition-shadow">
          <div class="flex items-center space-x-4">
            <div class="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-blue-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              {{ getInitials(friend.fullname) }}
            </div>
            <div class="flex-1">
              <h3 class="font-semibold text-gray-900">{{ friend.fullname }}</h3>
              <p class="text-sm text-gray-500">{{ friend.email }}</p>
            </div>
          </div>
          <div class="mt-4 flex space-x-2">
            <button
              @click="startChat(friend.userId)"
              class="flex-1 btn-primary text-sm py-2"
            >
              💬 Chat
            </button>
            <button
              @click="removeFriend(friend.userId)"
              class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors text-sm"
            >
              Remove
            </button>
          </div>
        </div>
        
        <div v-if="friends.length === 0" class="col-span-full">
          <div class="card text-center py-12">
            <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <p class="text-gray-500">No friends yet. Start connecting!</p>
          </div>
        </div>
      </div>

      <!-- Pending Requests Tab -->
      <div v-if="activeTab === 'pending'" class="space-y-4">
        <div v-for="request in pendingRequests" :key="request._id" class="card">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-lg">
                {{ getInitials(request.sender.fullname) }}
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">{{ request.sender.fullname }}</h3>
                <p class="text-sm text-gray-500">wants to be your friend</p>
              </div>
            </div>
            <div class="flex space-x-2">
              <button @click="acceptRequest(request._id)" class="btn-primary px-6">Accept</button>
              <button @click="declineRequest(request._id)" class="btn-secondary px-6">Decline</button>
            </div>
          </div>
        </div>
        
        <div v-if="pendingRequests.length === 0" class="card text-center py-12">
          <p class="text-gray-500">No pending friend requests</p>
        </div>
      </div>

      <!-- Sent Requests Tab -->
      <div v-if="activeTab === 'sent'" class="space-y-4">
        <div v-for="request in sentRequests" :key="request._id" class="card">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
                {{ getInitials(request.receiver.fullname) }}
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">{{ request.receiver.fullname }}</h3>
                <p class="text-sm text-gray-500">Pending acceptance</p>
              </div>
            </div>
            <button @click="cancelRequest(request._id)" class="btn-secondary px-6">Cancel</button>
          </div>
        </div>
        
        <div v-if="sentRequests.length === 0" class="card text-center py-12">
          <p class="text-gray-500">No sent friend requests</p>
        </div>
      </div>

      <!-- Find Friends Tab -->
      <div v-if="activeTab === 'users'">
        <div class="mb-4">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search users..."
            class="input-field max-w-md"
          />
        </div>
        
        <div v-if="filteredUsers.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="user in filteredUsers" :key="user.id || user._id" class="card group hover:shadow-lg transition-shadow">
            <div class="flex items-center space-x-4">
              <div class="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-blue-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {{ getInitials(user.fullname) }}
              </div>
              <div class="flex-1">
                <h3 class="font-semibold text-gray-900">{{ user.fullname }}</h3>
                <p class="text-sm text-gray-500">{{ user.email }}</p>
              </div>
            </div>
            <button
              @click="sendFriendRequest(user.id || user._id)"
              class="w-full mt-4 btn-primary"
              :disabled="isFriend(user.id || user._id) || hasPendingRequest(user.id || user._id)"
            >
              {{ getFriendButtonText(user.id || user._id) }}
            </button>
          </div>
        </div>
        
        <div v-else class="card text-center py-12">
          <div v-if="isLoadingUsers" class="flex flex-col items-center">
            <svg class="animate-spin h-12 w-12 text-primary-600 mb-4" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p class="text-gray-500">Loading users...</p>
          </div>
          <div v-else>
            <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <p class="text-gray-500">{{ allUsers.length === 0 ? 'No users available' : 'No users found matching your search' }}</p>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import MainLayout from '../components/MainLayout.vue'
import api from '../services/api'

const router = useRouter()
const activeTab = ref('friends')
const friends = ref([])
const pendingRequests = ref([])
const sentRequests = ref([])
const allUsers = ref([])
const searchQuery = ref('')
const isLoadingUsers = ref(false)

const filteredUsers = computed(() => {
  console.log('filteredUsers computed - allUsers.value:', allUsers.value)
  console.log('filteredUsers computed - isArray:', Array.isArray(allUsers.value))
  
  // Ensure allUsers is always an array
  if (!Array.isArray(allUsers.value)) {
    console.log('allUsers is not an array')
    return []
  }
  
  // If no search query, show all users (excluding current user)
  if (!searchQuery.value.trim()) {
    console.log('No search query, returning all users:', allUsers.value.length)
    return allUsers.value
  }
  
  // Filter based on search query
  const query = searchQuery.value.toLowerCase()
  const filtered = allUsers.value.filter(user => {
    const fullnameMatch = user.fullname?.toLowerCase().includes(query)
    const emailMatch = user.email?.toLowerCase().includes(query)
    return fullnameMatch || emailMatch
  })
  console.log('Search query:', query, 'Filtered results:', filtered.length)
  return filtered
})

const getInitials = (name) => {
  if (!name) return 'U'
  return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
}

const isFriend = (userId) => {
  return friends.value.some(f => f.userId === userId)
}

const hasPendingRequest = (userId) => {
  return sentRequests.value.some(r => {
    const receiverId = r.receiver?._id || r.receiver?.id
    return receiverId === userId || receiverId?._id === userId
  })
}

const getFriendButtonText = (userId) => {
  if (isFriend(userId)) return 'Already Friends'
  if (hasPendingRequest(userId)) return 'Request Sent'
  return 'Send Request'
}

const fetchFriends = async () => {
  try {
    const response = await api.get('/friends/list')
    friends.value = response.data.data.friends
  } catch (error) {
    console.error('Error fetching friends:', error)
  }
}

const fetchPendingRequests = async () => {
  try {
    const response = await api.get('/friends/pending')
    pendingRequests.value = response.data.data.pendingRequests
  } catch (error) {
    console.error('Error fetching pending requests:', error)
  }
}

const fetchSentRequests = async () => {
  try {
    const response = await api.get('/friends/sent')
    sentRequests.value = response.data.data.sentRequests
  } catch (error) {
    console.error('Error fetching sent requests:', error)
  }
}

const fetchUsers = async () => {
  try {
    isLoadingUsers.value = true
    const response = await api.get('/users')
    console.log('Full users response:', response)
    console.log('Users response data:', response.data)
    
    // Handle both response structures
    if (response.data.data && response.data.data.users) {
      allUsers.value = response.data.data.users
      console.log('Set users from response.data.data.users:', allUsers.value.length)
    } else if (response.data.data && Array.isArray(response.data.data)) {
      allUsers.value = response.data.data
      console.log('Set users from response.data.data array:', allUsers.value.length)
    } else if (Array.isArray(response.data)) {
      allUsers.value = response.data
      console.log('Set users from response.data array:', allUsers.value.length)
    } else if (response.data.success && response.data.data && Array.isArray(response.data.data)) {
      allUsers.value = response.data.data
      console.log('Set users from nested structure:', allUsers.value.length)
    } else {
      allUsers.value = []
      console.log('Could not find users array, setting to empty')
    }
    
    console.log('Final allUsers.value:', allUsers.value)
  } catch (error) {
    console.error('Error fetching users:', error)
    window.showError('Error', 'Failed to fetch users: ' + (error.response?.data?.message || error.message))
  } finally {
    isLoadingUsers.value = false
  }
}

const sendFriendRequest = async (receiverId) => {
  try {
    await api.post('/friends/send', { receiverId })
    await fetchSentRequests()
    window.showSuccess('Success!', 'Friend request sent!')
  } catch (error) {
    window.showError('Error', error.response?.data?.message || 'Failed to send friend request')
  }
}

const acceptRequest = async (requestId) => {
  try {
    await api.post('/friends/accept', { requestId })
    await fetchPendingRequests()
    await fetchFriends()
    window.showSuccess('Success!', 'Friend request accepted!')
  } catch (error) {
    window.showError('Error', error.response?.data?.message || 'Failed to accept request')
  }
}

const declineRequest = async (requestId) => {
  try {
    await api.post('/friends/decline', { requestId })
    await fetchPendingRequests()
  } catch (error) {
    window.showError('Error', error.response?.data?.message || 'Failed to decline request')
  }
}

const cancelRequest = async (requestId) => {
  try {
    await api.post('/friends/cancel', { requestId })
    await fetchSentRequests()
  } catch (error) {
    window.showError('Error', error.response?.data?.message || 'Failed to cancel request')
  }
}

const removeFriend = async (friendId) => {
  if (!confirm('Are you sure you want to remove this friend?')) return
  
  try {
    await api.post('/friends/remove', { friendId })
    await fetchFriends()
    window.showSuccess('Success!', 'Friend removed')
  } catch (error) {
    window.showError('Error', error.response?.data?.message || 'Failed to remove friend')
  }
}

const startChat = (friendId) => {
  router.push(`/private-chat/${friendId}`)
}

onMounted(() => {
  fetchFriends()
  fetchPendingRequests()
  fetchSentRequests()
  fetchUsers()
})
</script>

