import { defineStore } from 'pinia';
import axios from 'axios';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || ''
  }),
  actions: {
    async login(email, password) {
      const res = await axios.post('https://api.escuelajs.co/api/v1/auth/login', { email, password });
      this.token = res.data.access_token;
      localStorage.setItem('token', this.token);
    },
    logout() {
      this.token = '';
      localStorage.removeItem('token');
    }
  }
});