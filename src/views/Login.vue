<template>
  <div class="login-container">
    <form @submit.prevent="handleLogin" class="login-form">
      <h2 class="form-title">Login</h2>
      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="form-input"
        required
      />
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="form-input"
        required
      />
      <button type="submit" class="submit-button">
        Login
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '@/store/auth';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const router = useRouter();
const auth = useAuthStore();

async function handleLogin() {
  try {
    await auth.login(email.value, password.value);
    router.push('/dashboard');
  } catch (err) {
    alert('Login failed. Please check your credentials.');
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-image: linear-gradient(to right, #bee3f8, #d6bcfa);
}

.login-form {
  background-color: #ffffff;
  padding: 2rem;
  border-radius: 0.75rem; 
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  width: 100%;
  max-width: 28rem;
}

.form-title {
  font-size: 1.5rem; 
  font-weight: 700;
  margin-bottom: 1.5rem; 
  text-align: center;
  color: #1f2937;
}

.form-input {
  width: 100%;
  padding: 0.75rem; 
  border: 1px solid #d1d5db;
  border-radius: 0.5rem; 
  margin-bottom: 1.5rem; 
}

.form-input:focus {
  outline: none;
  border-color: #60a5fa;
  box-shadow: 0 0 0 2px #60a5fa;
}

.submit-button {
  width: 100%;
  background-color: #2563eb;
  color: #ffffff;
  font-weight: 600;
  padding-top: 0.75rem; 
  padding-bottom: 0.75rem; 
  border: none;
  border-radius: 0.5rem; 
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;
}

.submit-button:hover {
  background-color: #1d4ed8;
}
</style>