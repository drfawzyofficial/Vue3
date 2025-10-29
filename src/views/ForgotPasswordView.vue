<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 via-primary-100 to-blue-100 flex items-center justify-center p-4 relative overflow-hidden">
    <!-- Background decoration -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div class="absolute top-40 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div class="absolute -bottom-8 left-1/2 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
    </div>

    <div class="relative z-10 w-full max-w-md">
      <div class="card backdrop-blur-lg bg-white/90 shadow-2xl border border-white/20 animate-fade-in-up">
        <!-- Progress Steps -->
        <div class="flex items-center justify-center mb-8">
          <div class="flex items-center space-x-4">
            <div class="flex flex-col items-center">
              <div class="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors"
                   :class="step >= 1 ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-gray-400 border-gray-300'">
                <span v-if="step > 1">✓</span>
                <span v-else>1</span>
              </div>
              <span class="text-xs text-gray-600 mt-1">Email</span>
            </div>
            <div class="w-16 h-0.5 transition-colors" :class="step >= 2 ? 'bg-primary-600' : 'bg-gray-300'"></div>
            <div class="flex flex-col items-center">
              <div class="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors"
                   :class="step >= 2 ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-gray-400 border-gray-300'">
                <span v-if="step > 2">✓</span>
                <span v-else>2</span>
              </div>
              <span class="text-xs text-gray-600 mt-1">Code</span>
            </div>
            <div class="w-16 h-0.5 transition-colors" :class="step >= 3 ? 'bg-primary-600' : 'bg-gray-300'"></div>
            <div class="flex flex-col items-center">
              <div class="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors"
                   :class="step >= 3 ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-gray-400 border-gray-300'">
                <span v-if="step > 3">✓</span>
                <span v-else>3</span>
              </div>
              <span class="text-xs text-gray-600 mt-1">Password</span>
            </div>
          </div>
        </div>

        <!-- Header -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl shadow-lg mb-4 animate-bounce-in">
            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <h1 class="text-3xl font-bold bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Forgot Password
          </h1>
          <p class="text-gray-600">
              <span v-if="step === 1">Enter your email or phone to receive a reset code</span>
            <span v-else-if="step === 2">Enter the code sent to your email</span>
            <span v-else>Create a new password</span>
          </p>
        </div>

        <!-- Step 1: Email or Phone Input -->
        <transition name="slide-fade">
          <div v-if="step === 1" class="space-y-6">
            <!-- Email or Phone Input -->
            <div class="animate-fade-in-up-field">
              <label class="block text-sm font-medium text-gray-700 mb-2">Email or Phone Number</label>
              <input
                v-model="emailOrPhone"
                type="text"
                required
                class="input-field w-full"
                placeholder="Enter your email or phone number"
              />
              <p class="text-xs text-gray-500 mt-1">We'll send a verification code to your email</p>
            </div>

            <button type="button" @click="sendResetCode" class="w-full btn-primary" :disabled="isLoading">
              <span v-if="isLoading" class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              </span>
              <span v-else>Send Reset Code</span>
            </button>

            <div class="text-center">
              <RouterLink to="/login" class="text-primary-600 hover:text-primary-700 font-semibold transition-colors">
                ← Back to Login
              </RouterLink>
            </div>
          </div>
        </transition>

        <!-- Step 2: Enter Code -->
        <transition name="slide-fade">
          <div v-if="step === 2" class="space-y-6">
            <div class="text-center bg-blue-50 border border-blue-200 rounded-lg p-4 animate-fade-in-up-field">
              <svg class="w-12 h-12 mx-auto text-blue-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <p class="text-sm text-gray-600 mb-1">
                Code sent to your email
              </p>
              <p class="text-xs text-gray-500">Check your inbox and spam folder</p>
            </div>

            <div class="animate-fade-in-up-field" style="animation-delay: 0.1s">
              <label class="block text-sm font-medium text-gray-700 mb-2">Verification Code</label>
              <input
                v-model="code"
                type="text"
                maxlength="6"
                required
                class="input-field w-full text-center text-3xl tracking-widest font-mono"
                placeholder="000000"
                @input="code = code.replace(/\D/g, '')"
              />
              <p class="text-xs text-gray-500 mt-1">Enter the 6-digit code</p>
            </div>

            <button @click="verifyCodeAndContinue" class="w-full btn-primary" :disabled="isLoading || code.length !== 6">
              <span v-if="isLoading" class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Verifying...
              </span>
              <span v-else>Verify Code</span>
            </button>

            <div class="text-center space-y-2">
              <p class="text-xs text-gray-500">
                Didn't receive the code? 
                <button @click="resendCode" class="text-primary-600 hover:text-primary-700 font-semibold" :disabled="isLoading">
                  Resend Code
                </button>
              </p>
              <button @click="step = 1; emailOrPhone = ''" class="text-sm text-gray-600 hover:text-gray-700">
                ← Change Email/Phone
              </button>
            </div>
          </div>
        </transition>

        <!-- Step 3: Reset Password -->
        <transition name="slide-fade">
          <div v-if="step === 3" class="space-y-6">
            <div class="animate-fade-in-up-field">
              <label class="block text-sm font-medium text-gray-700 mb-2">New Password</label>
              <input
                v-model="newPassword"
                type="password"
                required
                minlength="6"
                class="input-field w-full"
                placeholder="Enter new password (min 6 characters)"
              />
              <p class="text-xs text-gray-500 mt-1">Must be at least 6 characters long</p>
            </div>

            <div class="animate-fade-in-up-field" style="animation-delay: 0.1s">
              <label class="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
              <input
                v-model="confirmPassword"
                type="password"
                required
                class="input-field w-full"
                placeholder="Confirm new password"
              />
              <p v-if="confirmPassword && newPassword !== confirmPassword" class="text-xs text-red-500 mt-1">Passwords do not match</p>
              <p v-else-if="confirmPassword && newPassword === confirmPassword" class="text-xs text-green-500 mt-1">✓ Passwords match</p>
            </div>

            <button @click="resetPassword" class="w-full btn-primary" :disabled="isLoading || newPassword !== confirmPassword || newPassword.length < 6">
              <span v-if="isLoading" class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Resetting...
              </span>
              <span v-else>Reset Password</span>
            </button>
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

const router = useRouter()

const step = ref(1)
const emailOrPhone = ref('')
const code = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const isLoading = ref(false)

async function sendResetCode() {
  // Validate emailOrPhone is provided
  if (!emailOrPhone.value || emailOrPhone.value.trim() === '') {
    window.showError('Error', 'Please enter your email or phone number')
    return
  }

  isLoading.value = true
  
  const payload = { emailOrPhone: emailOrPhone.value }
  
  const response = await api.post('/auth/forgot-password', payload)
  
  if (!response.data.success) {
    // Show error message from server
    const errorMessage = response.data.message || 'Failed to send reset code'
    
    if (response.status === 404) {
      window.showError('Not Found', 'No account found with this email or phone. Please check and try again.')
    } else if (response.status === 400) {
      window.showError('Validation Error', errorMessage)
    } else {
      window.showError('Error', errorMessage)
    }
  } else {
    // Only proceed if email/phone was found and code sent successfully
    window.showSuccess('Success!', 'Reset code sent to your email')
    step.value = 2
  }
  
  isLoading.value = false
}

async function verifyCodeAndContinue() {
  if (code.value.length !== 6) {
    window.showError('Error', 'Please enter a 6-digit code')
    return
  }

  isLoading.value = true
  
  const payload = { 
    emailOrPhone: emailOrPhone.value, 
    code: code.value 
  }
  
  const response = await api.post('/auth/verify-reset-code', payload)
  
  if (!response.data.success) {
    // Show error if code is invalid
    const errorMessage = response.data.message || 'Invalid verification code'
    
    if (response.status === 400) {
      window.showError('Invalid Code', errorMessage)
    } else if (response.status === 404) {
      window.showError('Not Found', 'The verification code could not be found. Please request a new code.')
    } else {
      window.showError('Error', errorMessage)
    }
  } else {
    // Only proceed if code is verified successfully
    window.showSuccess('Success!', 'Code verified successfully')
    step.value = 3
  }
  
  isLoading.value = false
}

async function resetPassword() {
  if (newPassword.value !== confirmPassword.value) {
    window.showError('Error', 'Passwords do not match')
    return
  }

  if (newPassword.value.length < 6) {
    window.showError('Error', 'Password must be at least 6 characters')
    return
  }

  isLoading.value = true
  
  const payload = { 
    emailOrPhone: emailOrPhone.value, 
    code: code.value, 
    newPassword: newPassword.value,
    password_conf: confirmPassword.value
  }
  
  const response = await api.post('/auth/reset-password', payload)
  
  if (!response.data.success) {
    const errorMessage = response.data.message || 'Failed to reset password'
    
    if (response.status === 400) {
      const errorData = response.data
      if (errorData.error === 'Validation Error') {
        window.showError('Validation Error', errorMessage)
      } else if (errorData.error === 'Invalid Code') {
        window.showError('Invalid Code', errorMessage)
      } else {
        window.showError('Error', errorMessage)
      }
    } else if (response.status === 404) {
      window.showError('Not Found', 'User not found or code has expired')
    } else {
      window.showError('Error', errorMessage)
    }
  } else {
    window.showSuccess('Success!', 'Password reset successfully')
    router.push('/login')
  }
  
  isLoading.value = false
}

async function resendCode() {
  await sendResetCode()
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

@keyframes fade-in-up-field {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up-field {
  animation: fade-in-up-field 0.5s ease-out both;
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
