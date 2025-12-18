<template>
  <div class="container my-5">
    <div class="card shadow-sm p-4" v-if="product">
      <div class="row g-4 align-items-start">
        
        <!-- Image -->
        <div class="col-md-4 text-center">
          <img
            :src="product.image"
            :alt="product.title"
            class="img-fluid rounded"
            style="max-height: 420px"
          />
        </div>

        <!-- Content -->
        <div class="col-md-8">
          <h2 class="fw-bold mb-1">{{ product.title }}</h2>
          <hr />

          <h4 class="fw-bold mb-3 text-warning">
            ${{ product.price }}
          </h4>

          <hr />

          <h6 class="fw-bold">About this product</h6>
          <p class="text-muted">
            {{ product.description }}
          </p>
         <button class="btn btn-dark mb-3" @click="router.push('/')">
                ← Back to Home
        </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const product = ref(null)
const route = useRoute()
const router = useRouter()

onMounted(async () => {
  const id = route.params.id
  const res = await axios.get(`https://fakestoreapi.com/products/${id}`)
  product.value = res.data
})
</script>



