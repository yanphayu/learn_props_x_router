<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const id = route.params.id;

console.log(id);

const data = ref({});

onMounted(async () => {
    try {
        const response = await fetch(
            "https://yanphayu.github.io/wallpaper_v1/",
        );

        if (!response.ok) throw new Error(response.status);

        const datas = await response.json();

        data.value = datas.find((item) => item.id == route.params.id);
    } catch (error) {
        console.log(error);
    }
});

async function downloadImage(url,fileName) {
  const response = await fetch(url);
  const blob = await response.blob();

  const objectUrl = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = objectUrl;
  a.download = fileName ;
  a.click();

  URL.revokeObjectURL(objectUrl);
}
</script>

<template>
    <div class="container">
        <div class="card">
            <img loading="lazy" :src="data.image" class="card-image" />
            <div class="card-name">{{ data.name }}</div>
            <button class="card-download" @click="downloadImage(data.image,data.name + '.jpg')">
                Download
            </button>
            <RouterLink class="card-btn" :data="data" :to="`/`">
                Back
            </RouterLink>
        </div>
    </div>
</template>
<style scoped>
.container{
    width:100%;
    height:100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}
.card {
    max-width: 300px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    padding-bottom: 0.5;
    border: 1px solid black;
    padding-bottom: 0.5rem;

    .card-image {
        width: 100%;
    }

    .card-btn {
        text-decoration: none;
        color: black;
        border: 1px solid black;
        padding: 0.3rem 1rem;
    }
    .card-btn:active {
        background-color: rgba(0, 0, 0, 0.141);
    }

    .card-download{
        border: none;
        background-color: transparent;
        text-decoration: underline;
        font-size: 1rem;
    }
}
</style>
