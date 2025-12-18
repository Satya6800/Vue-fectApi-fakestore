<script setup>
    import {onMounted, reactive } from 'vue';

import axios from 'axios';

let items = reactive(
  {
    products: []
  }
)
  onMounted(async ()=>{




  //1.Normal Fecth api 
  //   fetch('https://fakestoreapi.com/products')
  // .then(res => res.json())
  // .then(json =>{
  //   items.products =json;
  //      console.log(json);
  // })



  // 2.Fetch api axios
  // axios.get('https://fakestoreapi.com/products')
  // .then(res => {
  //   items.products = res.data;
  //   console.log(res);
  // })





  // 3.fexth api by asyncronus
  let res = await axios.get('https://fakestoreapi.com/products');
  items.products = res.data;



  })


</script>



<template>

    <div class="container mt-4">
  <div class="row g-4">
    <div
      class="col-12 col-sm-6 col-md-4 col-lg-3"
      v-for="product in items.products"
      :key="product.id"
    >
      <div class="card product-card border-2 shadow-sm h-100">
        <div class="image-wrapper">
          <img
            :src="product.image"
            :alt="product.title"
            class="card-img-top"
          />
        </div>

        <div class="card-body text-center px-3 py-3 d-flex flex-column">
          <h6 class="card-title mb-3 text-truncate">
            {{ product.title }}
          </h6>
         <router-link
  :to="{ name: 'carddetail', params: { id: product.id } }"
  class="btn btn-outline-dark btn-sm w-100"
>
  View details
</router-link>

        </div>
      </div>
    </div>
  </div>
</div>

</template>