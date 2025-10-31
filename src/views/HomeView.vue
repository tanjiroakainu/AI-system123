<template>
  <div class="min-h-screen bg-gradient-to-br from-halloween-green-50 via-candy-green-light/30 to-halloween-green-100">
    <!-- Header -->
    <nav class="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b-2 border-candy-green-DEFAULT/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row justify-between h-auto sm:h-16 items-center py-3 sm:py-0 gap-3 sm:gap-0">
          <div class="text-xl sm:text-2xl font-bold text-gradient-green animate-pulse-slow hover:scale-105 transition-transform cursor-pointer">
            🎃 Room Management System
          </div>
          <div class="flex flex-wrap justify-center gap-2 sm:gap-4">
            <router-link
              to="/login"
              class="px-4 py-2 text-halloween-green-600 hover:text-halloween-green-800 font-semibold rounded-lg hover:bg-halloween-green-100 transition-all duration-300 transform hover:scale-110"
            >
              Login
            </router-link>
            <router-link
              to="/register"
              class="btn-playful text-sm sm:text-base"
            >
              Register
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div class="text-center mb-8 sm:mb-12 animate-fade-in">
        <h1 class="text-responsive-xl font-bold text-gradient-green mb-4 animate-float">
          🧙‍♂️ Welcome to Our Hotel Room Management
        </h1>
        <p class="text-base sm:text-lg md:text-xl text-gray-700 mb-4 sm:mb-8">
          Discover and book your perfect room with our AI-powered assistant 🎃✨
        </p>
      </div>

      <!-- System Statistics Charts -->
      <div class="max-w-6xl mx-auto mb-8 sm:mb-12 animate-scale-in">
        <h2 class="text-xl sm:text-2xl md:text-3xl font-bold text-gradient-green mb-4 sm:mb-6 text-center">
          📊 System Statistics
        </h2>
        <SystemCharts />
      </div>

      <!-- Chatbot Section -->
      <div class="max-w-4xl mx-auto animate-fade-in">
        <RoomChatbot />
      </div>

      <!-- Footer with Developer Credit -->
      <footer class="max-w-7xl mx-auto mt-12 sm:mt-16 pb-8 animate-fade-in">
        <div class="text-center border-t border-halloween-green-200 pt-6 sm:pt-8">
          <p class="text-sm sm:text-base text-gray-600 mb-2">
            <span class="font-semibold text-halloween-green-700">Room Management System</span>
          </p>
          <p class="text-xs sm:text-sm text-gray-500">
            Developed by <span class="font-bold text-halloween-green-600">Raminder Jangao</span>
          </p>
          <p class="text-xs text-gray-400 mt-2">
            © 2025 All rights reserved
          </p>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import RoomChatbot from '@/components/RoomChatbot.vue'
import SystemCharts from '@/components/SystemCharts.vue'
</script>

