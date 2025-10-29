<template>
  <MainLayout>
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Chat Room</h1>
          <p class="text-gray-600 mt-1">Real-time conversations with your team</p>
        </div>
        <div class="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-full border border-green-200">
          <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span class="text-sm font-medium text-green-700">{{ onlineUsers }} Online</span>
        </div>
      </div>

      <!-- Chat Container -->
      <div class="card p-0 overflow-hidden shadow-xl border border-gray-200">
        <!-- Messages Area -->
        <div ref="messagesContainer" class="h-[650px] overflow-y-auto p-6 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 relative">
          <!-- Decorative background elements -->
          <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="absolute top-10 left-10 w-64 h-64 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div class="absolute bottom-10 right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          </div>

          <div class="relative z-10">
            <!-- Empty state -->
            <div v-if="messages.length === 0" class="flex items-center justify-center h-full min-h-[400px]">
              <div class="text-center animate-fade-in">
                <div class="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary-500 to-blue-500 rounded-3xl shadow-lg mb-6 animate-bounce-in">
                  <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">No messages yet</h3>
                <p class="text-gray-500">Start a conversation to see messages here!</p>
              </div>
            </div>

            <!-- Messages List -->
            <transition-group name="message-list" tag="div" class="space-y-4">
              <div
                v-for="(message, index) in messages"
                :key="message._id || message.id"
                :ref="el => { if (el) messageRefs[index] = el }"
                class="message-item flex"
                :class="message.sender === authStore.user?._id ? 'justify-end' : 'justify-start'"
              >
                <div class="flex items-end space-x-2 max-w-2xl" :class="message.sender === authStore.user?._id ? 'flex-row-reverse space-x-reverse' : ''">
                  <!-- Avatar -->
                  <div class="flex-shrink-0">
                    <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-blue-500 flex items-center justify-center text-white font-semibold shadow-lg">
                      {{ getInitials(message.senderName) }}
                    </div>
                  </div>

                  <!-- Message bubble -->
                  <div class="relative group">
                    <div
                      class="message-bubble rounded-2xl px-4 py-3 shadow-lg transition-all duration-300 hover:shadow-xl"
                      :class="message.sender === authStore.user?._id 
                        ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-br-md' 
                        : 'bg-white text-gray-900 border border-gray-200 rounded-bl-md'"
                    >
                      <!-- Sender name (only for received messages) -->
                      <p v-if="message.sender !== authStore.user?._id" class="text-xs font-semibold mb-2 opacity-80">{{ message.senderName }}</p>
                      
                      <!-- Text Message -->
                      <div v-if="message.messageType !== 'audio'" class="text-sm whitespace-pre-wrap break-words">
                        {{ message.content }}
                      </div>
                      
                      <!-- Audio Message -->
                      <div v-else class="flex items-center space-x-3 py-2">
                        <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                          </svg>
                        </div>
                        <audio controls class="flex-1" :class="message.sender === authStore.user?._id ? 'audio-primary' : 'audio-white'">
                          <source :src="message.audioFile?.url || getAudioUrl(message.audioFile?.filename)" type="audio/mpeg">
                          Your browser does not support the audio element.
                        </audio>
                      </div>

                      <!-- Timestamp -->
                      <div class="flex items-center mt-2" :class="message.sender === authStore.user?._id ? 'justify-end' : 'justify-start'">
                        <p class="text-xs opacity-70">{{ formatTime(message.timestamp) }}</p>
                      </div>
                    </div>

                    <!-- Message tail -->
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
            @click.stop
          />

          <!-- Recording indicator -->
          <div v-if="isRecording" class="absolute inset-x-0 -top-16 bg-red-50 border-2 border-red-300 rounded-2xl p-4 mx-4 flex items-center justify-between animate-slide-down">
            <div class="flex items-center space-x-3">
              <div class="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
              <span class="text-red-700 font-semibold">Recording... {{ recordingDuration }}s</span>
            </div>
            <button @click="stopRecording" class="text-red-600 hover:text-red-800 font-semibold">
              Stop
            </button>
          </div>

          <div class="flex items-end space-x-3">
            <!-- Emoji button -->
            <button
              @click="toggleEmojiPicker"
              class="flex-shrink-0 p-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-primary-600 transition-all duration-300 hover:scale-110 transform relative"
              title="Add emoji"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            <!-- Audio Recorder button -->
            <button
              @click="toggleRecording"
              class="flex-shrink-0 p-3 rounded-full transition-all duration-300 hover:scale-110 transform"
              :class="isRecording 
                ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-300/50' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-blue-600'"
              title="Record audio"
            >
              <svg v-if="!isRecording" class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
              </svg>
              <svg v-else class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h12v12H6z"/>
              </svg>
            </button>

            <!-- Message input -->
            <div class="flex-1 relative">
              <textarea
                v-model="messageInput"
                @keydown.enter.exact="handleEnterKey"
                @keydown.enter.shift.exact.prevent="messageInput += '\n'"
                @focus="showEmojiPicker = false"
                rows="1"
                class="w-full px-4 py-3 pr-12 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-all duration-300 max-h-32 overflow-y-auto"
                placeholder="Type a message... (Shift + Enter for new line)"
                style="line-height: 1.5;"
              ></textarea>
              <div class="absolute bottom-2 right-3 text-xs text-gray-400">
                {{ messageInput.length }}/1000
              </div>
            </div>

            <!-- Send button -->
            <button
              @click="sendMessage"
              :disabled="!messageInput.trim()"
              class="flex-shrink-0 btn-primary p-3 rounded-full transition-all duration-300 hover:scale-110 transform disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-300/50"
              title="Send message (Enter)"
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
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import MainLayout from '../components/MainLayout.vue'
import EmojiPicker from '../components/EmojiPicker.vue'
import { useAuthStore } from '../stores/auth'
import { initSocket, getSocket, disconnectSocket } from '../utils/socket'
import api from '../services/api'

const authStore = useAuthStore()
const messages = ref([])
const messageInput = ref('')
const messagesContainer = ref(null)
const isRecording = ref(false)
const recordingDuration = ref(0)
const showEmojiPicker = ref(false)
const onlineUsers = ref(0)
const messageRefs = ref([])

let mediaRecorder = null
let audioChunks = []
let recordingInterval = null
let socket = null

const getInitials = (name) => {
  if (!name) return 'U'
  return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
}

const getAudioUrl = (filename) => {
  return `http://localhost:3000/uploads/audio/${filename}`
}

const formatTime = (timestamp) => {
  if (!timestamp) return 'Now'
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now - date

  if (diff < 60000) return 'Just now'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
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

const handleEnterKey = (event) => {
  if (!event.shiftKey) {
    event.preventDefault()
    sendMessage()
  }
}

const sendMessage = async () => {
  if (!messageInput.value.trim()) return

  // Validate message length
  if (messageInput.value.length > 1000) {
    alert('Message is too long (max 1000 characters)')
    return
  }

  try {
    await api.post('/api/messages', { content: messageInput.value.trim() })
    messageInput.value = ''
  } catch (error) {
    console.error('Error sending message:', error)
    alert('Failed to send message')
  }
}

const toggleRecording = async () => {
  if (!isRecording.value) {
    startRecording()
  } else {
    stopRecording()
  }
}

const startRecording = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    mediaRecorder = new MediaRecorder(stream)
    audioChunks = []

    mediaRecorder.ondataavailable = (event) => {
      audioChunks.push(event.data)
    }

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunks, { type: 'audio/mpeg' })
      await uploadAudio(audioBlob)
    }

    mediaRecorder.start()
    isRecording.value = true
    recordingDuration.value = 0

    recordingInterval = setInterval(() => {
      recordingDuration.value++
    }, 1000)
  } catch (error) {
    console.error('Error accessing microphone:', error)
    alert('Microphone access denied')
  }
}

const stopRecording = () => {
  if (mediaRecorder && isRecording.value) {
    mediaRecorder.stop()
    mediaRecorder.stream.getTracks().forEach(track => track.stop())
    isRecording.value = false
    recordingDuration.value = 0
    if (recordingInterval) {
      clearInterval(recordingInterval)
      recordingInterval = null
    }
  }
}

const uploadAudio = async (audioBlob) => {
  try {
    const formData = new FormData()
    formData.append('audio', audioBlob, 'recording.mp3')
    formData.append('duration', recordingDuration.value)

    await api.upload('/upload-audio', formData)
  } catch (error) {
    console.error('Error uploading audio:', error)
    alert('Failed to upload audio message')
  }
}

// Fetch online users
const fetchOnlineUsers = async () => {
  try {
    const response = await api.get('/api/users/online')
    onlineUsers.value = response.data.count
  } catch (error) {
    console.error('Error fetching online users:', error)
  }
}

onMounted(async () => {
  try {
    // Fetch existing messages
    const response = await api.get('/api/messages')
    messages.value = response.data.data

    // Fetch online users
    await fetchOnlineUsers()

    // Initialize Socket.IO
    socket = initSocket(authStore.token)
    
    socket.on('receiveMessage', (message) => {
      messages.value.push(message)
      scrollToBottom()
    })

    // Update online users count
    socket.on('connection', () => {
      fetchOnlineUsers()
    })

    socket.on('disconnect', () => {
      fetchOnlineUsers()
    })

    // Scroll to bottom on mount
    scrollToBottom()

    // Close emoji picker when clicking outside
    document.addEventListener('click', () => {
      showEmojiPicker.value = false
    })
  } catch (error) {
    console.error('Error initializing chat:', error)
  }
})

onUnmounted(() => {
  if (socket) {
    socket.disconnect()
  }
  if (isRecording.value) {
    stopRecording()
  }
})
</script>

<style scoped>
@keyframes blob {
  0%, 100% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.5s ease-out;
}

@keyframes bounce-in {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
  }
}

.animate-bounce-in {
  animation: bounce-in 0.8s ease-out;
}

@keyframes slide-down {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-down {
  animation: slide-down 0.3s ease-out;
}

/* Message transitions */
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

/* Audio player styling */
.audio-primary::-webkit-media-controls-panel {
  background-color: rgba(255, 255, 255, 0.2);
}

.audio-white::-webkit-media-controls-panel {
  background-color: white;
}
</style>
