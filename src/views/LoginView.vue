<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 via-primary-100 to-blue-100 flex items-center justify-center p-3 sm:p-4 md:p-6 relative overflow-hidden">
    <!-- Parallax Background Elements -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- Floating geometric shapes -->
      <div class="absolute top-10 sm:top-20 left-5 sm:left-10 w-40 h-40 sm:w-72 sm:h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div class="absolute top-20 sm:top-40 right-5 sm:right-10 w-40 h-40 sm:w-72 sm:h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div class="absolute -bottom-8 left-1/2 w-40 h-40 sm:w-72 sm:h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
    </div>

    <!-- Animated circles background -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div v-for="i in 20" :key="i" 
        class="absolute rounded-full border-2 border-primary-200/30 animate-float"
        :style="{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 100 + 20}px`,
          height: `${Math.random() * 100 + 20}px`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${Math.random() * 10 + 10}s`
        }">
      </div>
    </div>

    <!-- Login Card -->
    <div class="relative z-10 w-full max-w-md mx-auto">
      <!-- Animated card entrance -->
      <div class="card backdrop-blur-lg bg-white/90 shadow-2xl border border-white/20 animate-fade-in-up p-4 sm:p-6 md:p-8">
        <!-- Logo and title -->
        <div class="text-center mb-6 sm:mb-8 animate-fade-in-delay">
          <div class="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl sm:rounded-2xl shadow-lg mb-3 sm:mb-4 animate-bounce-in">
            <svg class="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent mb-2">
            ElProject
          </h1>
          <p class="text-sm sm:text-base text-gray-600 animate-fade-in-up-delay">Welcome back! Please login to continue.</p>
        </div>

        <form @submit.prevent="handleLogin" novalidate autocomplete="off" class="space-y-4 sm:space-y-6">
          <!-- Error message with animation -->
          <transition
            enter-active-class="transition ease-out duration-300"
            enter-from-class="opacity-0 translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-200"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <div v-if="error" class="bg-red-50 border border-red-300 text-red-700 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg flex items-center space-x-2 text-sm sm:text-base animate-shake">
              <svg class="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
              </svg>
              <span class="text-xs sm:text-sm">{{ error }}</span>
            </div>
          </transition>

          <!-- Email or Phone Input -->
          <div class="animate-fade-in-up-field" style="animation-delay: 0.1s">
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Email or Phone Number</label>
            <div class="relative group">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              <input
                v-model="form.emailOrPhone"
                type="text"
                required
                class="input-field pl-10 transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
                placeholder="Enter your email or phone number"
              />
            </div>
          </div>

          <!-- Password Input -->
          <div class="animate-fade-in-up-field" style="animation-delay: 0.2s">
            <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Password</label>
            <div class="relative group">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input
                v-model="form.password"
                type="password"
                required
                class="input-field pl-10 transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <!-- Login Button -->
          <div class="animate-fade-in-up-field" style="animation-delay: 0.3s">
            <button
              type="submit"
              :disabled="isLoading"
              class="w-full btn-primary py-2.5 sm:py-3 text-sm sm:text-base transform transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
            >
              <span class="relative z-10 flex items-center justify-center">
                <span v-if="!isLoading">Login</span>
                <span v-else class="flex items-center">
                  <svg class="animate-spin -ml-1 mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in...
                </span>
              </span>
              <!-- Button shine effect -->
              <span class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></span>
            </button>
          </div>
        </form>

        <!-- Links -->
        <div class="mt-4 sm:mt-6 space-y-1.5 sm:space-y-2 text-center animate-fade-in-up-delay">
          <p class="text-sm sm:text-base text-gray-600">
            Don't have an account?
            <RouterLink to="/signup" class="text-primary-600 hover:text-primary-700 font-semibold transition-colors relative group">
              Sign up
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
            </RouterLink>
          </p>
          <p>
            <RouterLink to="/forgot-password" class="text-xs sm:text-sm text-primary-600 hover:text-primary-700 font-medium">
              Forgot Password?
            </RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  emailOrPhone: '',
  password: ''
})

const error = ref('')
const isLoading = ref(false)

async function handleLogin(event) {
  // Reset error state
  error.value = ''

  try {
    // Client-side validation
    const emailOrPhone = (form.value.emailOrPhone || '').trim()
    const password = (form.value.password || '')

    if (!emailOrPhone) {
      error.value = 'Email or phone is required'
      return
    }

    // Simple type detection similar to server-side
    const isEmail = emailOrPhone.includes('@')
    const isPhone = /^[\d\s\+\-\(\)]+$/.test(emailOrPhone)
    if (!isEmail && !isPhone) {
      error.value = 'Please enter a valid email address or phone number'
      return
    }

    if (!password) {
      error.value = 'Password is required'
      return
    }

    if (password.length < 6) {
      error.value = 'Password must be at least 6 characters long'
      return
    }

    // Set loading state
    isLoading.value = true

    // Attempt login
    const result = await authStore.login(emailOrPhone, password)

    if (result.success) {
      // Navigate to dashboard on success
      await router.push('/dashboard')
    } else {
      // Show error message on failure
      error.value = result.error || 'Login failed. Please try again.'
    }
  } catch (err) {
    // Catch any unexpected errors
    console.error('Login error:', err)
    error.value = 'An unexpected error occurred. Please try again.'
  } finally {
    // Always reset loading state
    isLoading.value = false
  }
}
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

.animation-delay-4000 {
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
  50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fade-in-up 0.6s ease-out;
}

.animate-fade-in-up-delay {
  animation: fade-in-up 0.6s ease-out 0.3s both;
}

.animate-fade-in-delay {
  animation: fade-in-up 0.6s ease-out 0.1s both;
}

@keyframes fade-in-up-field {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity:序号 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up-field {
  animation: fade-in-up-field 0.5s ease-out both;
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

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
  20%, 40%, 60%, 80% { transform: translateX(10px); }
}

.animate-shake {
  animation: shake 0.5s;
}
</style>
