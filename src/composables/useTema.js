import { ref } from 'vue'

const temaAtual = ref(localStorage.getItem('tema') || 'dark')

export function useTema() {
  function aplicarTema(tema) {
    if (tema === 'light') {
      document.documentElement.classList.add('light-mode')
      document.documentElement.classList.remove('p-dark')
    } else {
      document.documentElement.classList.remove('light-mode')
      document.documentElement.classList.add('p-dark')
    }
    localStorage.setItem('tema', tema)
    temaAtual.value = tema
  }

  // Inicializa
  aplicarTema(temaAtual.value)

  function alternarTema() {
    const novoTema = temaAtual.value === 'dark' ? 'light' : 'dark'
    aplicarTema(novoTema)
  }

  return { temaAtual, alternarTema }
}
