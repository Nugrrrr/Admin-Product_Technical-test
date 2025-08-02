import { createRouter, createWebHistory } from 'vue-router';
import Login from '@/views/Login.vue';
import Dashboard from '@/views/Dashboard.vue';
import ProductList from '@/views/ProductList.vue';
import ProductForm from '@/views/ProductForm.vue';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/dashboard', component: Dashboard },
  { path: '/products', component: ProductList },
  { path: '/products/new', component: ProductForm },
  { path: '/products/edit/:id', component: ProductForm, props: true }
];

export default createRouter({
  history: createWebHistory(),
  routes
});
