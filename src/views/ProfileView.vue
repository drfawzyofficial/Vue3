<template>
  <MainLayout>
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-gray-900 mb-6">Profile & Settings</h1>

      <!-- Tabs -->
      <div class="mb-6">
        <div class="flex space-x-2 border-b border-gray-200">
          <button
            @click="activeTab = 'profile'"
            class="px-6 py-3 font-medium text-sm transition-colors"
            :class="activeTab === 'profile' 
              ? 'text-primary-600 border-b-2 border-primary-600' 
              : 'text-gray-600 hover:text-gray-900'"
          >
            Profile
          </button>
          <button
            @click="activeTab = 'security'"
            class="px-6 py-3 font-medium text-sm transition-colors"
            :class="activeTab === 'security' 
              ? 'text-primary-600 border-b-2 border-primary-600' 
              : 'text-gray-600 hover:text-gray-900'"
          >
            Security
          </button>
          <button
            @click="activeTab = 'email'"
            class="px-6 py-3 font-medium text-sm transition-colors"
            :class="activeTab === 'email' 
              ? 'text-primary-600 border-b-2 border-primary-600' 
              : 'text-gray-600 hover:text-gray-900'"
          >
            Email Verification
          </button>
          <button
            @click="activeTab = 'preferences'"
            class="px-6 py-3 font-medium text-sm transition-colors"
            :class="activeTab === 'preferences' 
              ? 'text-primary-600 border-b-2 border-primary-600' 
              : 'text-gray-600 hover:text-gray-900'"
          >
            Preferences
          </button>
        </div>
      </div>

      <!-- Profile Tab -->
      <div v-if="activeTab === 'profile'" class="card">
        <h2 class="text-xl font-semibold mb-6">Personal Information</h2>
        
        <div class="flex flex-col items-center mb-6">
          <div class="relative">
            <div class="flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary-500 to-blue-500 rounded-full mb-4 shadow-lg overflow-hidden relative">
              <img
                v-if="avatarUrl && !imageError"
                :src="avatarUrl"
                :alt="authStore.user?.fullname"
                class="w-full h-full object-cover"
                @error="handleImageError"
                @load="handleImageLoad"
              />
              <span v-if="!avatarUrl || imageError" class="text-white text-3xl font-bold z-10">
                {{ getInitials(authStore.user?.fullname) }}
              </span>
            </div>
            <label
              class="absolute bottom-0 right-0 bg-primary-600 text-white rounded-full p-2 cursor-pointer hover:bg-primary-700 shadow-lg"
              for="avatar-upload"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </label>
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              class="hidden"
              @change="handleAvatarUpload"
              :disabled="isUploadingAvatar"
            />
          </div>
          <p class="text-xs text-gray-500 mt-2">Click camera icon to change avatar</p>
        </div>

        <form @submit.prevent="updateProfile" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              v-model="profileData.fullname"
              type="text"
              required
              minlength="2"
              class="input-field"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              v-model="profileData.email"
              type="email"
              required
              class="input-field"
              placeholder="Enter your email"
            />
            <p class="text-xs text-gray-500 mt-1">
              You can change your email address
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Phone (optional)
            </label>
            <input
              v-model="profileData.phone"
              type="tel"
              class="input-field"
              placeholder="e.g. +201234567890"
            />
            <p class="text-xs text-gray-500 mt-1">
              Use your phone to login in addition to email
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Role
            </label>
            <input
              :value="authStore.user?.role || 'user'"
              type="text"
              disabled
              class="input-field bg-gray-100 cursor-not-allowed capitalize"
            />
          </div>

          <div class="flex justify-end pt-4 border-t border-gray-200">
            <button type="submit" class="btn-primary" :disabled="isUpdating">
              <span v-if="isUpdating">Updating...</span>
              <span v-else>Save Changes</span>
            </button>
          </div>
        </form>
      </div>

      <!-- Security Tab -->
      <div v-if="activeTab === 'security'" class="card">
        <h2 class="text-xl font-semibold mb-6">Change Password</h2>
        
        <form @submit.prevent="changePassword" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Current Password
            </label>
            <input
              v-model="passwordData.currentPassword"
              type="password"
              required
              class="input-field"
              placeholder="Enter current password"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>
            <input
              v-model="passwordData.newPassword"
              type="password"
              required
              minlength="6"
              class="input-field"
              placeholder="Enter new password (min 6 characters)"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Confirm New Password
            </label>
            <input
              v-model="passwordData.confirmPassword"
              type="password"
              required
              class="input-field"
              placeholder="Confirm new password"
            />
          </div>

          <div class="flex justify-end pt-4 border-t border-gray-200">
            <button type="submit" class="btn-primary" :disabled="isChangingPassword">
              <span v-if="isChangingPassword">Changing...</span>
              <span v-else>Change Password</span>
            </button>
          </div>
        </form>

        <!-- Delete Account Section -->
        <div class="mt-8 pt-8 border-t border-red-200">
          <h3 class="text-lg font-semibold text-red-700 mb-4">Danger Zone</h3>
          <div class="bg-red-50 border border-red-200 rounded-lg p-6">
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <h4 class="text-base font-semibold text-red-900 mb-2">Delete Account</h4>
                <p class="text-sm text-red-700 mb-4">
                  Once you delete your account, there is no going back. This will permanently delete:
                </p>
                <ul class="text-sm text-red-600 list-disc list-inside mb-4 space-y-1">
                  <li>Your account and profile information</li>
                  <li>All messages you've sent (public and private)</li>
                  <li>All conversations you participated in</li>
                  <li>All friend requests and relationships</li>
                  <li>Your avatar and uploaded files</li>
                </ul>
                <p class="text-xs text-red-600 font-medium">
                  Please be certain before proceeding.
                </p>
              </div>
            </div>
            <div class="mt-4">
              <button
                @click="showDeleteConfirm = true"
                class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                :disabled="isDeletingAccount"
              >
                Delete My Account
              </button>
            </div>
          </div>
        </div>

        <!-- Delete Confirmation Modal -->
        <div
          v-if="showDeleteConfirm"
          class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          @click.self="showDeleteConfirm = false"
        >
          <div class="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
            <h3 class="text-xl font-bold text-red-700 mb-4">Confirm Account Deletion</h3>
            <p class="text-gray-700 mb-6">
              Are you absolutely sure you want to delete your account? This action cannot be undone and all your data will be permanently removed.
            </p>
            <div class="flex space-x-3">
              <button
                @click="showDeleteConfirm = false"
                class="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                :disabled="isDeletingAccount"
              >
                Cancel
              </button>
              <button
                @click="confirmDeleteAccount"
                class="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                :disabled="isDeletingAccount"
              >
                <span v-if="isDeletingAccount">Deleting...</span>
                <span v-else>Yes, Delete Account</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Preferences Tab -->
      <div v-if="activeTab === 'preferences'" class="space-y-6">
        <!-- Theme Settings -->
        <div class="card">
          <h3 class="text-lg font-semibold mb-4">Theme</h3>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-900">Dark Mode</p>
              <p class="text-sm text-gray-500">Switch to dark theme</p>
            </div>
            <button
              @click="toggleTheme"
              class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
              :class="isDarkMode ? 'bg-primary-600' : 'bg-gray-200'"
            >
              <span
                class="inline-block h-4 w-4 transform rounded-full bg-white transition"
                :class="isDarkMode ? 'translate-x-6' : 'translate-x-1'"
              ></span>
            </button>
          </div>
        </div>

        <!-- Notification Settings -->
        <div class="card">
          <h3 class="text-lg font-semibold mb-4">Notifications</h3>
          
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-900">Email Notifications</p>
                <p class="text-sm text-gray-500">Receive email updates</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input
                  v-model="preferences.emailNotifications"
                  type="checkbox"
                  class="sr-only peer"
                />
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-900">Friend Requests</p>
                <p class="text-sm text-gray-500">Get notified about friend requests</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input
                  v-model="preferences.friendRequests"
                  type="checkbox"
                  class="sr-only peer"
                />
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-900">New Messages</p>
                <p class="text-sm text-gray-500">Get notified about new messages</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input
                  v-model="preferences.newMessages"
                  type="checkbox"
                  class="sr-only peer"
                />
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </div>
        </div>

        <!-- Privacy Settings -->
        <div class="card">
          <h3 class="text-lg font-semibold mb-4">Privacy</h3>
          
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Profile Visibility
              </label>
              <select
                v-model="preferences.profileVisibility"
                class="input-field"
              >
                <option value="public">Public</option>
                <option value="friends">Friends Only</option>
                <option value="private">Private</option>
              </select>
            </div>

            <div class="flex items-center">
              <input
                v-model="preferences.showEmail"
                type="checkbox"
                class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label class="ml-2 text-sm font-medium text-gray-700">
                Show email on profile
              </label>
            </div>

            <div class="flex items-center">
              <input
                v-model="preferences.showOnlineStatus"
                type="checkbox"
                class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label class="ml-2 text-sm font-medium text-gray-700">
                Show online status
              </label>
            </div>
          </div>

          <div class="flex justify-end pt-4 border-t border-gray-200 mt-6">
            <button @click="savePreferences" class="btn-primary">
              Save Preferences
            </button>
          </div>
        </div>
      </div>

      <!-- Email Verification Tab -->
      <div v-if="activeTab === 'email'" class="card">
        <h2 class="text-xl font-semibold mb-6">Verify Your Email</h2>

        <div class="space-y-4">
          <div class="p-4 rounded-lg" :class="emailVerified ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'">
            <p class="font-medium">
              Status: <span class="capitalize">{{ emailVerified ? 'verified' : 'unverified' }}</span>
            </p>
            <p class="text-sm mt-1">
              Current email: <span class="font-mono">{{ authStore.user?.email }}</span>
            </p>
          </div>

          <div class="flex items-center space-x-2">
            <button class="btn-primary" :disabled="isVerifying || isSendingCode" @click="sendVerification">
              <span v-if="isSendingCode">Sending...</span>
              <span v-else>Send Verification Code</span>
            </button>
          </div>

          <form @submit.prevent="confirmVerification" class="flex items-center space-x-3">
            <input
              v-model="verification.code"
              type="text"
              maxlength="6"
              minlength="4"
              placeholder="Enter verification code"
              class="input-field w-48"
              required
            />
            <button class="btn-primary" :disabled="isVerifying">
              <span v-if="isVerifying">Verifying...</span>
              <span v-else>Verify</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import MainLayout from '../components/MainLayout.vue'
import { useAuthStore } from '../stores/auth'
import api from '../services/api'

const authStore = useAuthStore()
const activeTab = ref('profile')
const showAvatarModal = ref(false)
const isUpdating = ref(false)
const isChangingPassword = ref(false)
const isUploadingAvatar = ref(false)
const imageError = ref(false)
const showDeleteConfirm = ref(false)
const isDeletingAccount = ref(false)

const isSendingCode = ref(false)
const isVerifying = ref(false)
const emailVerified = computed(() => authStore.user?.emailVerified === true)
const verification = reactive({ code: '' })

const profileData = reactive({
  fullname: '',
  email: '',
  phone: ''
})

const passwordData = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const isDarkMode = ref(false)
const preferences = reactive({
  emailNotifications: true,
  friendRequests: true,
  newMessages: true,
  profileVisibility: 'public',
  showEmail: true,
  showOnlineStatus: true
})

const getInitials = (name) => {
  if (!name) return 'U'
  return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
}

const avatarUrl = computed(() => {
  if (authStore.user?.avatar) {
    // If avatar is already a full URL, use it; otherwise construct the URL
    if (authStore.user.avatar.startsWith('http')) {
      return authStore.user.avatar
    }
    // If it starts with /, prepend base URL
    if (authStore.user.avatar.startsWith('/')) {
      const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const url = `${baseURL}${authStore.user.avatar}`
      console.log('Avatar URL constructed:', url, 'from:', authStore.user.avatar)
      return url
    }
    // Otherwise assume it's just the filename
    const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    return `${baseURL}/auth/uploads/avatars/${authStore.user.avatar}`
  }
  return null
})

const handleImageError = (event) => {
  console.error('Failed to load avatar image:', avatarUrl.value)
  console.error('User avatar data:', authStore.user?.avatar)
  imageError.value = true
}

const handleImageLoad = () => {
  console.log('Avatar image loaded successfully:', avatarUrl.value)
  imageError.value = false
}

const handleAvatarUpload = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return

  // Validate file type
  if (!file.type.startsWith('image/')) {
    window.showError('Error', 'Please select an image file')
    return
  }

  // Validate file size (5MB)
  if (file.size > 5 * 1024 * 1024) {
    window.showError('Error', 'Image size must be less than 5MB')
    return
  }

  isUploadingAvatar.value = true
  imageError.value = false // Reset error state
  try {
    const result = await authStore.uploadAvatar(file)
    if (result.success) {
      window.showSuccess('Success!', 'Avatar uploaded successfully!')
      // Force recomputation by ensuring the image URL updates
      await new Promise(resolve => setTimeout(resolve, 100))
    } else {
      window.showError('Error', result.error || 'Failed to upload avatar')
    }
  } catch (error) {
    window.showError('Error', 'Failed to upload avatar')
  } finally {
    isUploadingAvatar.value = false
    // Reset file input
    event.target.value = ''
  }
}

const updateProfile = async () => {
  isUpdating.value = true
  try {
    const result = await authStore.updateProfile({
      fullname: profileData.fullname,
      email: profileData.email,
      phone: profileData.phone
    })
    if (result.success) {
      window.showSuccess('Success!', 'Profile updated successfully!')
    } else {
      window.showError('Error', result.error || 'Failed to update profile')
    }
  } catch (error) {
    window.showError('Error', 'Failed to update profile')
  } finally {
    isUpdating.value = false
  }
}

const changePassword = async () => {
  if (passwordData.newPassword !== passwordData.confirmPassword) {
    window.showError('Error', 'New passwords do not match')
    return
  }

  if (passwordData.newPassword.length < 6) {
    window.showError('Error', 'Password must be at least 6 characters long')
    return
  }

  isChangingPassword.value = true
  try {
    const result = await authStore.changePassword(
      passwordData.currentPassword,
      passwordData.newPassword
    )
    
    if (result.success) {
      window.showSuccess('Success!', 'Password changed successfully!')
      // Clear password fields
      passwordData.currentPassword = ''
      passwordData.newPassword = ''
      passwordData.confirmPassword = ''
    } else {
      window.showError('Error', result.error || 'Failed to change password')
    }
  } catch (error) {
    window.showError('Error', 'Failed to change password')
  } finally {
    isChangingPassword.value = false
  }
}

const toggleTheme = () => {
  isDarkMode.value = !isDarkMode.value
  // TODO: Implement theme switching logic
  window.showInfo('Theme', isDarkMode.value ? 'Dark mode enabled' : 'Light mode enabled')
}

const savePreferences = () => {
  // TODO: Save preferences to server
  localStorage.setItem('userPreferences', JSON.stringify(preferences))
  window.showSuccess('Success!', 'Preferences saved successfully!')
}

onMounted(() => {
  if (authStore.user) {
    profileData.fullname = authStore.user.fullname
    profileData.email = authStore.user.email
    profileData.phone = authStore.user.phone || ''
  }

  // Load preferences from localStorage
  const savedPreferences = localStorage.getItem('userPreferences')
  if (savedPreferences) {
    Object.assign(preferences, JSON.parse(savedPreferences))
  }
})

const sendVerification = async () => {
  isSendingCode.value = true
  try {
    const res = await authStore.sendEmailVerification()
    if (res.success) {
      window.showSuccess('Verification', 'Verification code sent to your email')
    } else {
      window.showError('Error', res.error || 'Failed to send code')
    }
  } catch (e) {
    window.showError('Error', 'Failed to send code')
  } finally {
    isSendingCode.value = false
  }
}

const confirmVerification = async () => {
  if (!verification.code || verification.code.length < 4) {
    window.showError('Error', 'Enter the code sent to your email')
    return
  }
  isVerifying.value = true
  try {
    const res = await authStore.verifyEmail(verification.code)
    if (res.success) {
      window.showSuccess('Verified', 'Email verified successfully')
      verification.code = ''
      // Refresh local fields if email changed
      if (authStore.user) {
        profileData.email = authStore.user.email
      }
    } else {
      window.showError('Error', res.error || 'Verification failed')
    }
  } catch (e) {
    window.showError('Error', 'Verification failed')
  } finally {
    isVerifying.value = false
  }
}

const confirmDeleteAccount = async () => {
  isDeletingAccount.value = true
  try {
    const result = await authStore.deleteAccount()
    if (result.success) {
      window.showSuccess('Account Deleted', 'Your account has been permanently deleted')
      // Redirect to login after a short delay
      setTimeout(() => {
        window.location.href = '/login'
      }, 2000)
    } else {
      window.showError('Error', result.error || 'Failed to delete account')
      showDeleteConfirm.value = false
    }
  } catch (error) {
    window.showError('Error', 'Failed to delete account')
    showDeleteConfirm.value = false
  } finally {
    isDeletingAccount.value = false
  }
}
</script>
