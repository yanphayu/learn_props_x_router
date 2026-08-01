<script setup>
defineProps({
    datas:Array
})
</script>

<template>
    <div class="container">
        <div v-for="data in datas" :key="data.id" class="card">
            <img loading="lazy" :src="data.image" class="card-image">
            <div class="card-name">{{ data.name }}</div>
            <RouterLink class="card-btn" :to="`/detail/${data.id}`">
                View
            </RouterLink>
        </div>
    </div>
</template>

<style scoped>
.container{
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(300px,1fr));
    justify-items: center;
    gap: 1rem;
    padding: 1rem;

    .card{
        max-width: 300px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        padding-bottom: 0.5rem;
        border: 1px solid black;


        .card-image{
            width: 100%;
        }    

        .card-btn{
            text-decoration: none;
            color: black;
            border: 1px solid black;
            padding: 0.3rem 1rem;
        }
        .card-btn:active{
            background-color: rgba(0, 0, 0, 0.141);
        }
    }

}
</style>