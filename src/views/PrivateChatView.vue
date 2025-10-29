<template>
  <MainLayout>
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center space-x-4">
          <RouterLink to="/friends" class="text-gray-600 hover:text-gray-900">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </RouterLink>
          <div v-if="otherUser" class="flex items-center space-x-3">
            <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {{ getInitials(otherUser.fullname) }}
            </div>
            <div>
              <h1 class="text-2xl font-bold text-gray-900">{{ otherUser.fullname }}</h1>
              <p class="text-sm text-gray-500">Private conversation</p>
            </div>
          </div>
        </div>
        <div class="flex items-center space-x-2">
          <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span class="text-sm text-gray-600">Active</span>
        </div>
      </div>

      <!-- Chat Container -->
      <div class="card p-0 overflow-hidden shadow-xl border border-gray-200">
        <!-- Messages Area -->
        <div ref="messagesContainer" class="h-[650px] overflow-y-auto p-6 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 relative">
          <div class="relative z-10">
            <transition-group name="message-list" tag="div" class="space-y-4">
              <div
                v-for="(message, index) in messages"
                :key="message.id || message._id"
                class="message-item flex"
                :class="message.sender === authStore.user?._id ? 'justify-end' : 'justify-start'"
              >
                <div class="flex items-end space-x-2 max-w-2xl" :class="message.sender === authStore.user?._id ? 'flex-row-reverse space-x-reverse' : ''">
                  <!-- Message bubble -->
                  <div class="relative group">
                    <div
                      class="message-bubble rounded-2xl px-4 py-3 shadow-lg"
                      :class="message.sender === authStore.user?._id 
                        ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-br-md' 
                        : 'bg-white text-gray-900 border border-gray-200 rounded-bl-md'"
                    >
                      <div v-if="message.sender !== authStore.user?._id" class="text-xs font-semibold mb-2 opacity-80">
                        {{ otherUser?.fullname }}
                      </div>
                      
                      <div class="text-sm whitespace-pre-wrap break-words">
                        {{ message.content }}
                      </div>

                      <div class="flex items-center mt-2" :class="message.sender === authStore.user?._id ? 'justify-end' : 'justify-start'">
                        <p class="text-xs opacity-70">{{ formatTime(message.timestamp) }}</p>
                      </div>
                    </div>

                    <div
                      class="absolute bottom-0 w-3 h-3"
                      :class="message.sender === authStore.user?._id 
                        ? 'right-0 translate-x-1/2 bg-primary-600 transform rotate-45' 
                        : 'left-0 -translate-x-1/2 bg-white border-l border-b border-gray-200 transform rotate-45'"
                    ></div>
                  </div>
                </div>
              </div>
            </transition-group>
          </div>
        </div>

        <!-- Input Area -->
        <div class="p-4 bg-white border-t border-gray-200 relative">
          <!-- Emoji picker -->
          <EmojiPicker 
            :show="showEmojiPicker" 
            @select="insertEmoji"
          />

          <div class="flex items-end space-x-3">
            <!-- Emoji button -->
            <button
              @click="toggleEmojiPicker"
              class="flex-shrink-0 p-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-primary-600 transition-all duration-300 hover:scale-110 transform"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            <!-- Message input -->
            <textarea
              v-model="messageInput"
              @keydown.enter.exact.prevent="sendPrivateMessage"
              @keydown.enter.shift.exact.prevent="messageInput += '\n'"
              @focus="showEmojiPicker = false"
              rows="1"
              class="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-all max-h-32 overflow-y-auto"
              placeholder="Type a message..."
            ></textarea>

            <!-- Send button -->
            <button
              @click="sendPrivateMessage"
              :disabled="!messageInput.trim()"
              class="flex-shrink-0 btn-primary p-3 rounded-full transition-all duration-300 hover:scale-110 transform disabled:opacity-50 shadow-lg shadow-primary-300/50"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MainLayout from '../components/MainLayout.vue'
import EmojiPicker from '../components/EmojiPicker.vue'
import { useAuthStore } from '../stores/auth'
import { initSocket, getSocket } from '../utils/socket'
import api from '../services/api'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const messages = ref([])
const messageInput = ref('')
const messagesContainer = ref(null)
const showEmojiPicker = ref(false)
const otherUser = ref(null)
const otherUserId = route.params.friendId
let socket = null

const getInitials = (name) => {
  if (!name) return 'U'
  return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
}

const formatTime = (timestamp) => {
  if (!timestamp) return 'Now'
  const date = new Date(timestamp)
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scroll({
        top: messagesContainer.value.scrollHeight,
        behavior: 'smooth'
      })
    }
  })
}

const toggleEmojiPicker = () => {
  showEmojiPicker.value = !showEmojiPicker.value
}

const insertEmoji = (emoji) => {
  messageInput.value += emoji
  showEmojiPicker.value = false
}

const fetchUserInfo = async () => {
  try {
    const response = await api.get(`/users/${otherUserId}`)
    otherUser.value = response.data.data.user
  } catch (error) {
    console.error('Error fetching user info:', error)
  }
}

const fetchMessages = async () => {
  try {
    const response = await api.get(`/private-messages/conversation/${otherUserId}`)
    messages.value = response.data.data.messages
    scrollToBottom()
  } catch (error) {
    console.error('Error fetching messages:', error)
  }
}

const sendPrivateMessage = async () => {
  if (!messageInput.value.trim()) return

  try {
    // Send via Socket.IO for real-time
    socket.emit('sendPrivateMessage', {
      receiverId: otherUserId,
      content: messageInput.value.trim()
    })
    
    messageInput.value = ''
  } catch (error) {
    console.error('Error sending message:', error)
    alert('Failed to send message')
  }
}

onMounted(async () => {
  await fetchUserInfo()
  await fetchMessages()

  // Initialize Socket.IO
  socket = initSocket(authStore.token)
  
  socket.on('receivePrivateMessage', (message) => {
    // Only add if it's from the current conversation
    if (message.receiver === otherUserId || message.sender === otherUserId) {
      messages.value.push(message)
      scrollToBottom()
    }
  })

  // Close emoji picker when clicking outside
  document.addEventListener('click', () => {
    showEmojiPicker.value = false
  })
})

onUnmounted(() => {
  if (socket) {
    socket.off('receivePrivateMessage')
  }
})
</script>

<style scoped>
.message-list-enter-active {
  transition: all 0.3s ease-out;
}

.message-list-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.message-item {
  animation: messageSlideIn 0.3s ease-out;
}

@keyframes messageSlideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

