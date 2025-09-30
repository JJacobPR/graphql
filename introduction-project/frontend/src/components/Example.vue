<script setup lang="ts">
import { ref, onMounted } from "vue";

const text = ref("");

onMounted(async () => {
  const response = await fetch("http://localhost:8000/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: "query { hello }" }),
  });
  const data = await response.json();
  text.value = data.data.hello;
});
</script>

<template>
  <h1>{{ text }}</h1>
</template>
