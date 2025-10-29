<template>
  <div v-if="show" class="absolute bottom-full left-0 mb-2 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-80 max-h-80 overflow-y-auto emoji-picker-container">
    <div class="grid grid-cols-8 gap-2">
      <button
        v-for="emoji in emojis"
        :key="emoji"
        @click="selectEmoji(emoji)"
        class="text-2xl hover:bg-gray-100 rounded-lg p-2 transition-colors hover:scale-110 transform"
      >
        {{ emoji }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select'])

// Popular emojis
const emojis = ref([
  '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣',
  '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰',
  '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜',
  '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏',
  '😒', '😞', '😔', '😟', '😕', '🙁', '😣', '😖',
  '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡',
  '🤬', '🤯', '😳', '🥵', ' groan🥶', '😱', '😨', '😰',
  '😥', '😓', '🤗', '🤔', '🤭', '🤫', '🤥', '😶',
  '😐', '😑', '😬', '🙄', '😯', '😦', '😧', '😮',
  '😲', '🥱', '😴', '🤤', '😪', '😵', '冰冷😵‍💫', '🤐',
  '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕', '🤑',
  '🤠', '😈', '👿', '👹', '👺', '🤡', '💩', '👻',
  '💀', '☠️', '👽', '👾', '🤖', '🎃', '😺', '😸',
  '😹', '😻', '😼', '😽', '🙀', '😿', '😾', '❤️',
  '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎',
  '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘',
  '💝', '💟', '☮️', '✝️', '☪️', '🕉', '☸️', '✡️',
  '🔯', '🕎', '☯️', '☦️', '🛐', '⛎', '♈', '♉',
  '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑',
  '♒', '♓', '🆔', '↔️', '↕️', '➡️', '⬅️', '⬆️',
  '⬇️', '↗️', '↘️', '↙️', '↖️', '↩️', '↪️', '⤴️',
  '⤵️', '🔃', '🔄', '🔙', '🔚', '🔛', '🔜', '🔝',
  '✅', '✔️', '❌', '❎', '➰', '➿', '〽️', '✳️',
  '✴️', '❇️', '©️', '®️', '™️', '💯', '🔰', '🔱',
  '🚸', '🔺', '🔻', '💠', '♦️', '♠️', '♥️', '♣️',
  '🃏', '🀄', '🎴', '🎭', '🖼️', '🎨', '👑', '🏆',
  '💌', '💍', '🏅', '🎖️', '🎗️', '🎫', '🎟️', '🎪'
])

const selectEmoji = (emoji) => {
  emit('select', emoji)
}
</script>

<style scoped>
.emoji-picker-container::-webkit-scrollbar {
  width: 6px;
}

.emoji-picker-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.emoji-picker-container::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 10px;
}

.emoji-picker-container::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>

