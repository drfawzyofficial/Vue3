<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-primary-50 to-purple-100 flex items-center justify-center p-4 relative overflow-hidden">
    <!-- Parallax Background Elements -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- Floating geometric shapes -->
      <div class="absolute top-10 left-10 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div class="absolute top-60 right-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div class="absolute bottom-10 left-1/3 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
    </div>

    <!-- Animated particles background -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div v-for="i in 25" :key="i" 
        class="absolute rounded-full border-2 border-blue-200/20 animate-pulse-float"
        :style="{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 80 + 15}px`,
          height: `${Math.random() * 80 + 15}px`,
          animationDelay: `${Math.random() * 3}s`,
          animationDuration: `${Math.random() * 8 + 8}s`
        }">
      </div>
    </div>

    <!-- Signup Card -->
    <div class="relative z-10 w-full max-w-md">
      <!-- Animated card entrance -->
      <div class="card backdrop-blur-lg bg-white/90 shadow-2xl border border-white/20 animate-card-enter">
        <!-- Logo and title -->
        <div class="text-center mb-8 animate-title-enter">
          <div class="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 via-primary-500 to-purple-600 rounded-3xl shadow-xl mb-4 animate-logo-spin">
            <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 class="text-5xl font-bold bg-gradient-to-r from-blue-600 via-primary-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Join ElProject
          </h1>
          <p class="text-gray-600">Create your account to get started.</p>
        </div>

        <form @submit.prevent="handleSignup" class="space-y-5">
          <!-- Error message with animation -->
          <transition
            enter-active-class="transition ease-out duration-300"
            enter-from-class="opacity-0 translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-200"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <div v-if="error" class="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2 animate-shake">
              <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
              </svg>
              <span>{{ error }}</span>
            </div>
          </transition>

          <!-- Full Name Input -->
          <div class="animate-field-enter" style="animation-delay: 0.1s">
            <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <div class="relative group">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <input
                v-model="form.fullname"
                type="text"
                required
                class="input-field pl-10 transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          <!-- Email Input -->
          <div class="animate-field-enter" style="animation-delay: 0.15s">
            <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <div class="relative group">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              <input
                v-model="form.email"
                type="email"
                required
                class="input-field pl-10 transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
                placeholder="Enter your email"
              />
            </div>
          </div>

          <!-- Phone Input -->
          <div class="animate-field-enter" style="animation-delay: 0.175s">
            <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <div class="relative group">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <input
                v-model="form.phone"
                type="tel"
                required
                class="input-field pl-10 transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
                placeholder="e.g. +201234567890"
              />
            </div>
            <p class="text-xs text-gray-500 mt-1">You can use your phone to login in addition to email</p>
          </div>

          <!-- Password Input -->
          <div class="animate-field-enter" style="animation-delay: 0.2s">
            <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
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
                minlength="6"
                class="input-field pl-10 transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
                placeholder="Create a password (min. 6 characters)"
              />
            </div>
          </div>

          <!-- Confirm Password Input -->
          <div class="animate-field-enter" style="animation-delay: 0.25s">
            <label class="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
            <div class="relative group">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <input
                v-model="form.confirmPassword"
                type="password"
                required
                class="input-field pl-10 transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
                placeholder="Confirm your password"
              />
            </div>
          </div>

          <!-- Sign Up Button -->
          <div class="animate-field-enter" style="animation-delay: 0.3s">
            <button
              type="submit"
              :disabled="isLoading"
              class="w-full btn-primary py-3 transform transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
            >
              <span class="relative z-10 flex items-center justify-center">
                <span v-if="!isLoading">Sign Up</span>
                <span v-else class="flex items-center">
                  <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 易懂.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating account...
                </span>
              </span>
              <!-- Button shine effect -->
              <span class="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></span>
            </button>
          </div>
        </form>

        <!-- Login link -->
        <div class="mt-6 text-center animate-title-enter">
          <p class="text-gray-600">
            Already have an account?
            <RouterLink to="/login" class="text-primary-600 hover:text-primary-700 font-semibold transition-colors relative group">
              Login
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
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
  fullname: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
})

const error = ref('')
const isLoading = ref(false)

async function handleSignup() {
  error.value = ''

  if (form.value.password !== form.value.confirmPassword) {
    error.value = 'Passwords do not match'
    return
  }

  if (form.value.password.length < 6) {
    error.value = 'Password must be at least 6 characters long'
    return
  }

  isLoading.value = true

  const result = await authStore.signup(
    form.value.fullname,
    form.value.email,
    form.value.phone,
    form.value.password,
    form.value.confirmPassword
  )

  if (result.success) {
    router.push('/dashboard')
  } else {
    error.value = result.error
  }

  isLoading.value = false
}
</script>

<style scoped>
@keyframes blob {
  0%, 100% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}

.animate-blob {
  animation: blob 8s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}

@keyframes pulse-float {
  0%, 100% { transform: translateY(0px) scale(1); opacity: 0.6; }
  50% { transform: translateY(-30px) scale(1.1); opacity: 1; }
}

.animate-pulse-float {
  animation: pulse-float 8s ease-in-out infinite;
}

@keyframes card-enter {
  from {
    opacity: 0;
    transform: translateY(40px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.animate-card-enter {
  animation: card-enter 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes title-enter {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-title-enter {
  animation: title-enter 0.6s ease-out 0.2s both;
}

@keyframes field-enter {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-field-enter {
  animation: field-enter 0.5s ease-out both;
}

@keyframes logo-spin {
  from {
    opacity: 0;
    transform: rotate(-180deg) scale(0.5);
  }
  to {
    opacity: 1;
    transform: rotate(0) scale(1);
  }
}

.animate-logo-spin {
  animation: logo-spin 1s cubic-bezier(0.68, -0.55, 0.265, 1.55);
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
