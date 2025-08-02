<template>
  <div class="dashboard-layout">
    <Sidebar />
    <main class="main-content">
      <h1 class="content-title">Welcome to Dashboard</h1>
      </main>
  </div>
</template>

<script setup>
import Sidebar from '@/components/Sidebar.vue';
</script>

<style scoped>
:global(body) {
  font-family: Arial, sans-serif;
  margin: 0;
}

.dashboard-layout {
  display: flex;
  min-height: 100vh;
  background-color: #f0f2f5; 
}

.main-content {
  flex-grow: 1; 
  padding: 2rem; 
}

.content-title {
  font-size: 2rem; 
  font-weight: 700;
  color: #1f2937; 
  margin-bottom: 1.5rem;
}
</style>