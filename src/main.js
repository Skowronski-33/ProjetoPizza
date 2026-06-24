import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import setupVeeValidate from './plugins/vee-validate'

import PrimeVue from 'primevue/config'
import { definePreset } from '@primevue/themes'
import Aura from '@primevue/themes/aura'
import 'primeicons/primeicons.css'

setupVeeValidate()

const CustomPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '#fff9e6',
            100: '#ffefc1',
            200: '#ffe292',
            300: '#ffd35f',
            400: '#ffc634',
            500: '#fcba03',
            600: '#d99e00',
            700: '#ab7a00',
            800: '#815900',
            900: '#5a3d00',
            950: '#352200'
        }
    }
})

const app = createApp(App)

app.use(router)
app.use(PrimeVue, {
    theme: {
        preset: CustomPreset,
        options: {
            darkModeSelector: '.p-dark',
        }
    },
    locale: {
        firstDayOfWeek: 0,
        dayNames: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
        dayNamesShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
        dayNamesMin: ['Do', 'Se', 'Te', 'Qa', 'Qi', 'Sx', 'Sa'],
        monthNames: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
        monthNamesShort: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        today: 'Hoje',
        clear: 'Limpar'
    }
})

app.mount('#app')
