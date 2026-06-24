<template>
    <div id="main-banner">        
    </div>
</template>

<script>
    export default{
        name: "Banner"
    }
</script>

<style scoped>
   #main-banner {
    background-image: url('/public/img/pizza.jpg');
    background-position: center;
    background-size: cover;
    background-attachment: fixed;
    height: 70vh;
    max-height: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }
  
  #main-banner::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8));
    z-index: 1;
  }

  /* Caso você adicione conteúdo ao banner depois */
  #main-banner > * {
    position: relative;
    z-index: 2;
  }
</style>
