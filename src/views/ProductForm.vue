<template>
  <div class="layout">
    <Sidebar />
    <main class="main-content">
      <h1 class="page-title">{{ id ? 'Edit Product' : 'Add New Product' }}</h1>
      <div class="form-container">
        <form @submit.prevent="saveProduct">
          <div class="form-group">
            <label for="title">Title</label>
            <input id="title" class="form-input" v-model="product.title" placeholder="Product Title" required />
          </div>

          <div class="form-group">
            <label for="price">Price</label>
            <input id="price" class="form-input" v-model.number="product.price" placeholder="Price" required type="number" />
          </div>

          <div class="form-group">
            <label for="description">Description</label>
            <textarea id="description" class="form-input" v-model="product.description" placeholder="Description" required rows="4"></textarea>
          </div>

          <div class="form-group">
            <label for="category">Category</label>
            <select id="category" class="form-input" v-model.number="product.categoryId" required>
              <option disabled value="">Please select one</option>
              <option v-for="c in categories" :value="c.id" :key="c.id">{{ c.name }}</option>
            </select>
          </div>

          <div class="form-group">
            <label for="image">Product Image</label>
            <input id="image" class="form-input" type="file" @change="handleImageUpload" />
          </div>
          
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Save Product</button>
            <button type="button" @click="cancel" class="btn btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';
import Sidebar from '@/components/Sidebar.vue';

const router = useRouter();
const route = useRoute();
const product = ref({ title: '', price: 0, description: '', categoryId: '', images: [] });
const categories = ref([]);
const id = route.params.id;

async function fetchProduct() {
  const res = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`);
  const p = res.data;
  product.value = { ...p, categoryId: p.category.id };
}

async function fetchCategories() {
  const res = await axios.get('https://api.escuelajs.co/api/v1/categories');
  categories.value = res.data;
}

async function handleImageUpload(e) {
  const formData = new FormData();
  formData.append('file', e.target.files[0]);
  const res = await axios.post('https://api.escuelajs.co/api/v1/files/upload', formData);
  product.value.images = [res.data.location];
}

async function saveProduct() {
  if (!id && !product.value.images.length) return alert('Upload image first for a new product!');
  const confirmed = confirm('Save this product?');
  if (!confirmed) return;
  if (id) {
    await axios.put(`https://api.escuelajs.co/api/v1/products/${id}`, {
      title: product.value.title,
      price: product.value.price,
      description: product.value.description,
      categoryId: product.value.categoryId,
      images: product.value.images
    });
  } else {
    await axios.post('https://api.escuelajs.co/api/v1/products', product.value);
  }
  router.push('/products');
}

function cancel() {
  if (confirm('Cancel and go back?')) router.push('/products');
}

onMounted(() => {
  fetchCategories();
  if (id) fetchProduct();
});
</script>

<style scoped>
.layout { display: flex; }
.main-content { flex-grow: 1; padding: 2rem; background-color: #f0f2f5; }
.page-title { font-size: 2rem; font-weight: 700; color: #1f2937; margin-bottom: 1.5rem; }
.btn { padding: 0.75rem 1.5rem; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background-color 0.2s; }
.btn-primary { background-color: #2563eb; color: white; }
.btn-primary:hover { background-color: #1d4ed8; }
.btn-secondary { background-color: #6c757d; color: white; }
.btn-secondary:hover { background-color: #5a6268; }

.form-container { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); max-width: 700px; }
.form-group { margin-bottom: 1.5rem; }
label { display: block; font-weight: 600; color: #374151; margin-bottom: 0.5rem; }
.form-input { width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 8px; box-sizing: border-box; }
.form-input:focus { outline: none; border-color: #2563eb; box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2); }
input[type="file"].form-input { padding: 0.5rem; }
.form-actions { display: flex; gap: 1rem; margin-top: 2rem; }
</style>