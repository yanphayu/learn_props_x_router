<script setup>
import { computed, onMounted, ref } from "vue";
import Child from "./Child.vue";

const datas = ref([]);
const isLoading = ref(true);

onMounted(async () => {
    try {
        const response = await fetch(
            "https://yanphayu.github.io/wallpaper_v1/",
        );

        if (!response.ok) {
            throw new Error(`HTTP error status : ${response.status}`);
        }

        datas.value = await response.json();
    } catch (error) {
        console.log("Fetch error : ", error);
    } finally {
        isLoading.value = false;
    }
});

const search = ref("");

const filterData = computed(() =>
    datas.value.filter((data) =>
        data.name.toLowerCase().includes(search.value.toLowerCase()),
    ),
);
</script>

<template>
    <div class="nav-bar">
        <input type="text" v-model="search" placeholder="Search..."/>
    </div>
    <Child :datas="filterData" />
</template>

<style scoped>
.nav-bar {
    width: 100%;
    height: 80px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);

    position: sticky;
    top: 0;

    input{
        background-color: transparent;
        outline: none;
        border: 1px solid black;
        padding: 5px 10px;
        font-size: 1rem;
    }
}
</style>
