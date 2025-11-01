<template>
  <div class="px-4 py-4 sm:py-6">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient-green">📁 Category Management</h1>
      <button
        @click="showAddModal = true"
        class="btn-playful px-4 py-2 rounded-md"
      >
        Add Category
      </button>
    </div>

    <!-- Add/Edit Category Modal -->
    <div
      v-if="showAddModal || editingCategory"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="closeModal"
    >
      <div class="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 class="text-xl font-bold mb-4">{{ editingCategory ? 'Edit Category' : 'Add Category' }}</h2>
        <form @submit.prevent="handleSaveCategory" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
            <input
              v-model="categoryForm.name"
              type="text"
              required
              class="input-playful w-full text-sm sm:text-base"
              placeholder="e.g., Standard, Deluxe, Suite"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="categoryForm.description"
              rows="3"
              required
              class="input-playful w-full text-sm sm:text-base"
              placeholder="Describe this category..."
            ></textarea>
          </div>
          <div class="flex space-x-3">
            <button
              type="submit"
              class="btn-playful flex-1 py-2 rounded-md"
            >
              {{ editingCategory ? 'Update' : 'Add' }} Category
            </button>
            <button
              type="button"
              @click="closeModal"
              class="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Categories Table (Desktop) / Cards (Mobile) -->
    <!-- Desktop Table View -->
    <div class="hidden md:block bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Description
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Created At
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="category in categories" :key="category.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ category.name }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-500">
              {{ category.description }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ new Date(category.createdAt).toLocaleDateString() }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
              <button
                @click="editCategory(category)"
                class="text-blue-600 hover:text-blue-900"
              >
                Edit
              </button>
              <button
                @click="deleteCategory(category.id)"
                class="text-red-600 hover:text-red-900"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mobile Card View -->
    <div class="md:hidden space-y-4">
      <div
        v-for="category in categories"
        :key="category.id"
        class="bg-white rounded-lg shadow p-4 card-playful"
      >
        <div class="flex justify-between items-start mb-3">
          <h3 class="text-lg font-bold text-gray-900">{{ category.name }}</h3>
          <div class="flex space-x-2">
            <button
              @click="editCategory(category)"
              class="text-blue-600 hover:text-blue-900 text-sm font-medium px-2 py-1 rounded hover:bg-blue-50"
            >
              Edit
            </button>
            <button
              @click="deleteCategory(category.id)"
              class="text-red-600 hover:text-red-900 text-sm font-medium px-2 py-1 rounded hover:bg-red-50"
            >
              Delete
            </button>
          </div>
        </div>
        <p class="text-sm text-gray-600 mb-2">{{ category.description }}</p>
        <p class="text-xs text-gray-500">
          Created: {{ new Date(category.createdAt).toLocaleDateString() }}
        </p>
      </div>
      <div v-if="categories.length === 0" class="text-center py-8 text-gray-500">
        No categories found. Add your first category!
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getCategories, createCategory, updateCategory, deleteCategory as deleteCategoryUtil } from '@/utils/categories'
import type { Category } from '@/types'

const categories = ref<Category[]>([])
const showAddModal = ref(false)
const editingCategory = ref<Category | null>(null)
const categoryForm = ref({
  name: '',
  description: ''
})

function loadCategories() {
  categories.value = getCategories()
}

function closeModal() {
  showAddModal.value = false
  editingCategory.value = null
  categoryForm.value = { name: '', description: '' }
}

function editCategory(category: Category) {
  editingCategory.value = category
  categoryForm.value = { ...category }
}

function handleSaveCategory() {
  if (editingCategory.value) {
    updateCategory(editingCategory.value.id, categoryForm.value)
  } else {
    createCategory(categoryForm.value)
  }
  loadCategories()
  closeModal()
}

function deleteCategory(id: string) {
  if (confirm('Are you sure you want to delete this category?')) {
    deleteCategoryUtil(id)
    loadCategories()
  }
}

onMounted(() => {
  loadCategories()
})
</script>

