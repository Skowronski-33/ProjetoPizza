<template>
  <div>
    <Navbar :logo="logo_src" :alt="app_name"/>
    <router-view/>
    <Footer v-if="$route.path !== '/pedidos'"/>
  </div>
  
</template>

<script>

  import Navbar from './components/Navbar.vue';
  import Footer from './components/Footer.vue';
  export default {
    components:{
      Navbar,
      Footer
    },
    data(){
      return{
        logo_src:"/img/logo.png",
        app_name:"Nossa pizza"
      }
    }
  }
</script>

<style>
  :root {
    --primary: #fcba03;
    --primary-hover: #e5a800;
    --bg-primary: #111;
    --bg-secondary: #222;
    --bg-input: #333;
    --text-primary: #f5f5f5;
    --text-secondary: #ccc;
    --border-color: #444;
    --border-radius: 8px;
    --shadow: 0 4px 12px rgba(0,0,0,0.3);
    --font-heading: 'Outfit', sans-serif;
    --font-body: 'Inter', sans-serif;
  }

  html.light-mode {
    --primary: #d35400;
    --primary-hover: #b84500;
    --bg-primary: #f0f0f0;
    --bg-secondary: #ffffff;
    --bg-input: #ffffff;
    --text-primary: #222;
    --text-secondary: #555;
    --border-color: #ddd;
    --shadow: 0 4px 12px rgba(0,0,0,0.1);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: var(--font-body);
    background-color: var(--bg-primary);
    color: var(--text-primary);
  }

  a {
    text-decoration: none;
    color: var(--primary);
  }

  /* ESTILOS GLOBAIS DE FORMULÁRIO */
  input[type="text"], input[type="date"], input[type="time"], select, textarea {
    background: var(--bg-input);
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius);
    padding: 0.75rem;
    color: var(--text-primary);
    width: 100%;
    transition: border-color .3s;
    color-scheme: dark;
    font-family: var(--font-body);
  }

  input[type="text"]:focus, input[type="date"]:focus, input[type="time"]:focus, select:focus, textarea:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(252,186,3,0.3);
  }

  /* BOTOES GLOBAIS */
  .btn-primary {
    background-color: var(--primary);
    color: #000;
    font-weight: bold;
    border: 1px solid var(--primary);
    padding: 10px 16px;
    font-size: 16px;
    cursor: pointer;
    transition: .2s ease-in-out;
    border-radius: var(--border-radius);
    width: 100%;
    font-family: var(--font-body);
  }

  .btn-primary:hover {
    background-color: var(--primary-hover);
    transform: translateY(-2px);
  }

  @keyframes slideUpFade {
    0% { opacity: 0; transform: translateY(30px); }
    100% { opacity: 1; transform: translateY(0); }
  }

  #app {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  .main-container {
    flex: 1;
    margin: 50px;
    animation: slideUpFade 0.6s ease-out forwards;
  }

  h1 {
    text-align: center;
    font-size: 42px;
    margin-bottom: 30px;
    color: var(--primary);
    font-family: var(--font-heading);
  }
</style>
