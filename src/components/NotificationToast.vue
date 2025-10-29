<template>
  <TransitionGroup
    name="notification"
    tag="div"
    class="fixed top-4 right-4 z-50 flex flex-col gap-3 pointer-events-none"
  >
    <div
      v-for="notification in notifications"
      :key="notification.id"
      class="pointer-events-auto min-w-[320px] max-w-md shadow-lg rounded-lg border overflow-hidden transform transition-all"
      :class="{
        'bg-green-50 border-green-200': notification.type === 'success',
        'bg-red-50 border-red-200': notification.type === 'error',
        'bg-blue-50 border-blue-200': notification.type === 'info',
        'bg-yellow-50 border-yellow-200': notification.type === 'warning'
      }"
    >
      <div class="flex items-start p-4">
        <!-- Icon -->
        <div
          class="flex-shrink-0 rounded-full p-2"
          :class="{
            'bg-green-100': notification.type === 'success',
            'bg-red-100': notification.type === 'error',
            'bg-blue-100': notification.type === 'info',
            'bg-yellow-100': notification.type === 'warning'
          }"
        >
          <svg
            v-if="notification.type === 'success'"
            class="w-6 h-6 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <svg
            v-else-if="notification.type === 'error'"
            class="w-6 h-6 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
          <svg
            v-else-if="notification.type === 'info'"
            class="w-6 h-6 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <svg
            v-else
            class="w-6 h-6 text-yellow-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <!-- Content -->
        <div class="ml-3 flex-1">
          <p
            class="text-sm font-semibold"
            :class="{
              'text-green-800': notification.type === 'success',
              'text-red-800': notification.type === 'error',
              'text-blue-800': notification.type === 'info',
              'text-yellow-800': notification.type === 'warning'
            }"
          >
            {{ notification.title }}
          </p>
          <p
            v-if="notification.message"
            class="mt-1 text-sm"
            :class="{
              'text-green-700': notification.type === 'success',
              'text-red-700': notification.type === 'error',
              'text-blue-700': notification.type === 'info',
              'text-yellow-700': notification.type === 'warning'
            }"
          >
            {{ notification.message }}
          </p>
        </div>

        <!-- Close button -->
        <button
          @click="removeNotification(notification.id)"
          class="ml-4 flex-shrink-0 inline-flex rounded-md p-1.5 hover:bg-opacity-20 focus:outline-none transition-colors"
          :class="{
            'text-green-500 hover:bg-green-500': notification.type === 'success',
            'text-red-500 hover:bg-red-500': notification.type === 'error',
            'text-blue-500 hover:bg-blue-500': notification.type === 'info',
            'text-yellow-500 hover:bg-yellow-500': notification.type === 'warning'
          }"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Progress bar -->
      <div
        class="h-1 bg-opacity-20"
        :class="{
          'bg-green-500': notification.type === 'success',
          'bg-red-500': notification.type === 'error',
          'bg-blue-500': notification.type === 'info',
          'bg-yellow-500': notification.type === 'warning'
        }"
      >
        <div
          class="h-full transition-all"
          :class="{
            'bg-green-600': notification.type === 'success',
            'bg-red-600': notification.type === 'error',
            'bg-blue-600': notification.type === 'info',
            'bg-yellow-600': notification.type === 'warning'
          }"
          :style="{ width: `${notification.progress}%` }"
        ></div>
      </div>
    </div>
  </TransitionGroup>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const notifications = ref([])

let notificationId = 0

const removeNotification = (id) => {
  const index = notifications.value.findIndex((n) => n.id === id)
  if (index > -1) {
    notifications.value.splice(index, 1)
  }
}

const addNotification = (type, title, message = '', duration = 3000) => {
  const id = notificationId++
  const notification = {
    id,
    type,
    title,
    message,
    progress: 100
  }

  notifications.value.push(notification)

  // Auto-remove after duration
  if (duration > 0) {
    const interval = 50 // Update every 50ms
    const decrement = interval / duration * 100
    
    const timer = setInterval(() => {
      notification.progress -= decrement
      if (notification.progress <= 0) {
        clearInterval(timer)
        removeNotification(id)
      }
    }, interval)
  }
}

// Expose methods to window for global use
onMounted(() => {
  window.showNotification = (type, title, message, duration) => {
    addNotification(type, title, message, duration)
  }

  window.showSuccess = (title, message, duration) => {
    addNotification('success', title, message, duration)
  }

  window.showError = (title, message, duration) => {
    addNotification('error', title, message, duration)
  }

  window.showInfo = (title, message, duration) => {
    addNotification('info', title, message, duration)
  }

  window.showWarning = (title, message, duration) => {
    addNotification('warning', title, message, duration)
  }
})
</script>

<style scoped>
.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}

.notification-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.notification-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>

