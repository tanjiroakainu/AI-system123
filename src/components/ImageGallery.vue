<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
    @click.self="close"
  >
    <div class="max-w-6xl w-full p-6">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-xl font-bold text-white">{{ title }}</h3>
        <button
          @click="close"
          class="text-white hover:text-gray-300 text-2xl"
        >
          ×
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[80vh] overflow-y-auto">
        <div
          v-for="(img, index) in images"
          :key="index"
          class="bg-white rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition"
          @click="openFullSize(img)"
        >
          <img :src="img" :alt="`Photo ${index + 1}`" class="w-full h-64 object-cover" />
        </div>
      </div>
    </div>

    <!-- Full Size Image Modal -->
    <div
      v-if="fullSizeImage"
      class="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50"
      @click="fullSizeImage = null"
    >
      <img :src="fullSizeImage" alt="Full size" class="max-w-full max-h-full object-contain" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  show: boolean
  images: string[]
  title: string
}>()

const emit = defineEmits<{
  close: []
}>()

const fullSizeImage = ref<string | null>(null)

function close() {
  emit('close')
}

function openFullSize(img: string) {
  fullSizeImage.value = img
}
</script>

