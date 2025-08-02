<template>
  <aside class="sidebar">
    <div>
      <h2 class="sidebar-title">Menu</h2>
      <router-link to="/dashboard" class="nav-link">Dashboard</router-link>
      <router-link to="/products" class="nav-link">Products</router-link>
    </div>
    <div class="logout-section">
      <button @click="handleLogout" class="logout-button">Logout</button>
    </div>
  </aside>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

function handleLogout() {
  const confirmed = confirm('Are you sure you want to log out?');
  if (confirmed) {
    router.push('/login');
  }
}
</script>

<style scoped>
.sidebar {
  width: 250px;
  height: 100vh; 
  background-color: #2d3748; 
  color: #e2e8f0;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between; 
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);
}

.sidebar-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 2rem;
  color: #ffffff;
  text-align: center;
}

.nav-link {
  display: block;
  padding: 0.75rem 1rem;
  margin-bottom: 0.5rem;
  color: #a0aec0; 
  text-decoration: none;
  border-radius: 0.375rem; 
  transition: background-color 0.2s, color 0.2s;
}

.nav-link:hover {
  background-color: #4a5568;
  color: #ffffff;
}

.nav-link.router-link-exact-active {
  background-color: #2563eb; 
  color: #ffffff;
  font-weight: 600;
}

.logout-button {
  width: 100%;
  text-align: left;
  background-color: transparent;
  color: #a0aec0;
  border: 1px solid #4a5568;
  padding: 0.75rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  font-size: 1rem;
  font-family: inherit;
  transition: background-color 0.2s, color 0.2s;
}

.logout-button:hover {
  background-color: #ef4444; 
  border-color: #ef4444;
  color: #ffffff;
}
</style>