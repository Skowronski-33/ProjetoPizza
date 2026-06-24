<template>
    <div id="nav">
        <router-link to="/" id="logo-url">
            <img :src="logo" :alt="alt" id="logo">
        </router-link>
        <router-link to="/">Início</router-link>   
        <router-link to="/pedidos">Pedidos</router-link>
        <router-link to="/dashboard">Dashboard</router-link>
        
        <button @click="alternarTema" class="tema-btn" :aria-label="'Alternar para tema ' + (temaAtual === 'dark' ? 'claro' : 'escuro')">
            <span v-if="temaAtual === 'dark'">🌙</span>
            <span v-else>☀️</span>
        </button>


    </div>
</template>

<script>
    import { useTema } from '@/composables/useTema'
    export default {
       name: "Navbar" ,
       props:["logo", "alt"],
       setup() {
           const { temaAtual, alternarTema } = useTema()
           return { temaAtual, alternarTema }
       }
    }
</script>

<style scoped>
  #nav {
    background-color: var(--bg-secondary);
    border-bottom: 4px solid var(--bg-primary);
    padding: 15px clamp(20px, 5vw, 50px);
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 2rem;
    box-shadow: 0 2px 10px rgba(0,0,0,0.5);
  }



  .tema-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    transition: transform 0.2s;
  }
  .tema-btn:hover {
    transform: scale(1.1);
  }

  #nav #logo-url {
    margin: auto;
    margin-left: 0;
  }

  #logo {
    width: 40px;
    height: 40px;
  }

  #nav a {
    color: var(--primary);
    text-decoration: none;
    transition: .2s ease-in-out;
    font-family: var(--font-heading);
    position: relative;
    padding-bottom: 4px;
  }

  #nav a::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: 0;
    left: 0;
    background-color: var(--primary);
    transition: width .3s;
  }

  #nav a:hover::after {
    width: 100%;
  }

  .logo {
    font-family: var(--font-heading);
    letter-spacing: 1px;
  }

  #nav a:hover {
    color: var(--text-primary);
  }
</style>
