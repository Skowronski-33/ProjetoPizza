<template>
  <div class="dashboard-analitico">
    <div v-if="loading" class="loading">Carregando estatísticas...</div>
    <div v-else-if="pizzas.length === 0" class="empty">Nenhum dado disponível.</div>
    <div v-else class="charts-grid">
      
      <div class="kpi-card">
        <div class="kpi-info">
          <h3>Total de Pedidos</h3>
          <p class="kpi-value">{{ pizzas.length }}</p>
        </div>
      </div>


      <div class="chart-container">
        <h3>Pizzas mais pedidas</h3>
        <div class="chart-wrapper doughnut-wrapper">
          <Doughnut :data="chartSabores" :options="pieOptions" />
          <div class="doughnut-center">
             <span class="donut-number">{{ pizzas.length }}</span>
             <span class="donut-label">Pizzas</span>
          </div>
        </div>
      </div>

      <div class="chart-container full-width">
        <h3>Status dos Pedidos</h3>
        <div class="chart-wrapper">
          <Bar :data="chartStatus" :options="barOptions" />
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import { defineComponent, ref, computed, onMounted } from 'vue'
import { Bar, Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement } from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement)

export default defineComponent({
  name: 'DashboardAnalitico',
  components: { Bar, Doughnut },
  setup() {
    const pizzas = ref([])
    const loading = ref(true)

    const fetchData = async () => {
      try {
        const req = await fetch('http://localhost:3000/pizzas')
        pizzas.value = await req.json()
      } catch (err) {
        console.error(err)
      } finally {
        loading.value = false
      }
    }

    onMounted(fetchData)

    const coresBase = ['#f1c40f', '#f39c12', '#e67e22', '#d35400', '#e74c3c', '#c0392b', '#f5b041', '#eb984e']

    const saboresData = computed(() => {
      const contagem = {}
      pizzas.value.forEach(p => {
        contagem[p.sabor] = (contagem[p.sabor] || 0) + 1
      })
      return contagem
    })

    const chartSabores = computed(() => ({
      labels: Object.keys(saboresData.value),
      datasets: [{
        data: Object.values(saboresData.value),
        backgroundColor: coresBase,
        borderWidth: 0
      }]
    }))

    const statusData = computed(() => {
      const contagem = {}
      pizzas.value.forEach(p => {
        contagem[p.status] = (contagem[p.status] || 0) + 1
      })
      return contagem
    })

    const getStatusColor = (status) => {
      switch(status) {
        case 'Solicitado': return 'rgba(243, 156, 18, 0.6)';
        case 'Em produção': return 'rgba(52, 152, 219, 0.6)';
        case 'Saiu para entrega': return 'rgba(155, 89, 182, 0.6)';
        case 'Finalizado': return 'rgba(46, 204, 113, 0.6)';
        default: return '#fcba03';
      }
    }

    const chartStatus = computed(() => {
      const labels = Object.keys(statusData.value);
      return {
        labels: labels,
        datasets: [{
          label: 'Quantidade',
          data: Object.values(statusData.value),
          backgroundColor: labels.map(label => getStatusColor(label)),
          borderRadius: { topLeft: 8, topRight: 8, bottomLeft: 0, bottomRight: 0 },
          borderSkipped: false
        }]
      }
    })

    const pieOptions = {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: { position: 'bottom', labels: { color: '#888', usePointStyle: true, boxWidth: 8 } }
      }
    }

    const barOptions = {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true, ticks: { precision: 0, color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        x: { ticks: { color: '#888' }, grid: { display: false } }
      },
      plugins: {
        legend: { display: false }
      }
    }

    return {
      pizzas, loading, saboresData, chartSabores, chartStatus, pieOptions, barOptions
    }
  }
})
</script>

<style scoped>
.dashboard-analitico {
  margin-bottom: 3rem;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

.loading, .empty {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
  background-color: var(--bg-secondary);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  color: var(--text-primary);
}

.charts-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.kpi-card {
  background-color: var(--bg-secondary);
  padding: 1.5rem;
  border-radius: var(--border-radius);
  box-shadow: 0 4px 6px rgba(0,0,0,0.15);
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid rgba(255,255,255,0.05);
}

.kpi-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.4);
}

.kpi-icon {
  font-size: 3rem;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
}

.kpi-info {
  text-align: left;
}

.kpi-card h3 {
  font-size: 1.1rem;
  color: var(--text-secondary);
  margin-bottom: 0.2rem;
  font-family: var(--font-heading);
}

.kpi-value {
  font-size: 2.5rem;
  font-weight: bold;
  color: var(--primary);
  line-height: 1;
}

.chart-container {
  background-color: var(--bg-secondary);
  padding: 1.5rem;
  border-radius: var(--border-radius);
  box-shadow: 0 4px 6px rgba(0,0,0,0.15);
  transition: transform 0.3s ease;
  border: 1px solid rgba(255,255,255,0.05);
}

.chart-container:hover {
  transform: translateY(-5px);
}

.chart-container h3 {
  margin-bottom: 1rem;
  text-align: center;
  font-family: var(--font-heading);
  color: var(--text-primary);
}

.chart-wrapper {
  position: relative;
  height: 250px;
}

.doughnut-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
}

.doughnut-center {
  position: absolute;
  top: 45%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
}

.donut-number {
  font-size: 2.2rem;
  font-weight: bold;
  color: var(--text-primary);
  line-height: 1;
}

.donut-label {
  font-size: 0.85rem;
  color: var(--text-secondary);
  opacity: 0.8;
}

@media (min-width: 768px) {
  .charts-grid {
    grid-template-columns: 1fr 1fr;
  }
  .chart-container.full-width {
    grid-column: 1 / -1;
  }
}
</style>
