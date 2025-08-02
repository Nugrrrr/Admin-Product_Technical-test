<template>
  <div class="layout">
    <Sidebar />
    <main class="main-content">
      <header class="page-header">
        <h1 class="page-title">Products</h1>
        <button class="btn btn-primary" @click="$router.push('/products/new')">
          + Add Product
        </button>
      </header>

      <div class="filter-container">
        <input v-model="filter.title" placeholder="Filter title" class="form-input" />
        <input type="number" v-model.number="filter.price_min" placeholder="Min price" class="form-input" />
        <input type="number" v-model.number="filter.price_max" placeholder="Max price" class="form-input" />
        <select v-model="filter.categoryId" class="form-input">
          <option :value="null">All Categories</option>
          <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
        </select>
        <button @click="fetchProducts" class="btn btn-secondary">Filter</button>
      </div>

      <div class="list-container">
        <ul>
          <li v-for="product in products" :key="product.id" class="list-item">
            <span class="item-title">{{ product.title }} - <strong>${{ product.price }}</strong></span>
            <div class="item-actions">
              <button @click="editProduct(product.id)" class="btn btn-edit">Edit</button>
              <button @click="deleteProduct(product.id)" class="btn btn-delete">Delete</button>
            </div>
          </li>
        </ul>
      </div>

      <div class="pagination-controls">
        <button @click="prevPage" :disabled="page === 1" class="btn btn-secondary">Previous</button>
        <button @click="nextPage" class="btn btn-secondary">Next</button>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import Sidebar from '@/components/Sidebar.vue';
import { useRouter } from 'vue-router';

const products = ref([]);
const filter = ref({ title: '', price_min: null, price_max: null, categoryId: null });
const page = ref(1);
const categories = ref([]);
const router = useRouter();

async function fetchProducts() {
  const params = { offset: (page.value - 1) * 5, limit: 5 };
  for (const key in filter.value) {
    if (filter.value[key] !== null && filter.value[key] !== '') {
      params[key] = filter.value[key];
    }
  }
  const res = await axios.get(`https://api.escuelajs.co/api/v1/products`, { params });
  products.value = res.data;
}

async function fetchCategories() {
  const res = await axios.get('https://api.escuelajs.co/api/v1/categories');
  categories.value = res.data;
}

function nextPage() { page.value++; fetchProducts(); }
function prevPage() { if (page.value > 1) page.value--; fetchProducts(); }
function editProduct(id) { router.push(`/products/edit/${id}`); }
async function deleteProduct(id) {
  if (confirm('Delete this product?')) {
    await axios.delete(`https://api.escuelajs.co/api/v1/products/${id}`);
    fetchProducts();
  }
}

onMounted(() => {
  fetchProducts();
  fetchCategories();
});
</script>

<style scoped>
.layout { display: flex; }
.main-content { flex-grow: 1; padding: 2rem; background-color: #f0f2f5; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.page-title { font-size: 2rem; font-weight: 700; color: #1f2937; }
.btn { padding: 0.5rem 1rem; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; transition: background-color 0.2s; }
.btn-primary { background-color: #2563eb; color: white; }
.btn-primary:hover { background-color: #1d4ed8; }
.btn-secondary { background-color: #e2e8f0; color: #2d3748; }
.btn-secondary:hover { background-color: #cbd5e1; }
.btn:disabled { background-color: #d1d5db; cursor: not-allowed; }

.filter-container { display: flex; gap: 1rem; align-items: center; background: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.form-input { padding: 0.5rem; border: 1px solid #d1d5db; border-radius: 6px; flex-grow: 1; }

.list-container { background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.list-item { display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.5rem; border-bottom: 1px solid #e5e7eb; }
.list-item:last-child { border-bottom: none; }
.item-title { color: #1f2937; }
.item-actions { display: flex; gap: 0.5rem; }
.btn-edit { background-color: #f59e0b; color: white; }
.btn-edit:hover { background-color: #d97706; }
.btn-delete { background-color: #ef4444; color: white; }
.btn-delete:hover { background-color: #dc2626; }

.pagination-controls { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1.5rem; }
</style>