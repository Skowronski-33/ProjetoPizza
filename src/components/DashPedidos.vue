<template>
    <div id="pizza-table">
        <div>
            <div id="pizza-table-heading">
                <div class="order-id">#:</div>
                <div>Cliente:</div>
                <div>Massa/Sabor:</div>
                <div>Agendado para:</div>
                <div>Entrega:</div>
                <div>Opcionais:</div>
                <div>Ações:</div>
            </div>

        </div>
        <div id="pizza-table-rows">
            <div class="pizza-table-row" v-for="pizza in pizzas" :key="pizza.id">
                <div class="order-number"><span class="mobile-label">#:</span> {{ pizza.id}}</div>
                <div><span class="mobile-label">Cliente:</span> {{ pizza.nome }}</div>
                <div><span class="mobile-label">Massa/Sabor:</span> {{ pizza.massa }}<br>{{ pizza.sabor }}</div>
                <div>
                    <span class="mobile-label">Agendado para:</span>
                    <span v-if="pizza.agendar">{{ new Date(pizza.dataHoraAgendada).toLocaleString('pt-BR') }}</span>
                    <span v-else>Imediato</span>
                </div>
                <div>
                    <span class="mobile-label">Entrega:</span>
                    <div style="display: flex; flex-direction: column; gap: 4px;">
                        <span v-if="pizza.modoEntrega === 'delivery'" style="font-weight: bold; color: var(--primary);">Delivery</span>
                        <span v-else style="font-weight: bold;">Retirada</span>
                        <small v-if="pizza.endereco" style="opacity: 0.8; font-size: 0.85em; line-height: 1.2;">
                            {{ pizza.endereco.rua }}, {{ pizza.endereco.numero }}<br>
                            {{ pizza.endereco.bairro }}
                        </small>
                    </div>
                </div>
                <div class="opcionais-cell">
                    <span class="mobile-label">Opcionais:</span>
                    <ul>
                        <li v-for="(opcional, index) in pizza.opcionais" :key="index">{{ opcional }}</li>
                    </ul>
                </div>
                <div class="acoes-cell">
                    <span class="mobile-label">Ações:</span>
                    <div class="status-row">
                        <Select v-model="pizza.status" :options="status" optionLabel="tipo" optionValue="tipo" :class="getStatusClass(pizza.status)" @change="updatePizzaValue(pizza.id, $event.value)" style="min-width: 150px" />
                        <Button icon="pi pi-times" severity="danger" text rounded aria-label="Cancelar Pedido" @click="deletePizza(pizza.id)" title="Cancelar Pedido" />
                    </div>
                    <Button label="Saiu para entrega" severity="info" size="small" @click="updatePizzaValue(pizza.id, 'Saiu para entrega')" v-if="pizza.status !== 'Saiu para entrega' && pizza.status !== 'Finalizado'" />
                    <Button label="Finalizar Pedido" severity="success" size="small" @click="updatePizzaValue(pizza.id, 'Finalizado')" v-else-if="pizza.status === 'Saiu para entrega'" />
                </div>
            </div>

        </div>

    </div>

</template>

<script>
import { fetchPizzas, fetchStatus, updatePizzaStatus, deletePizzaApi } from '@/services/api'
import Select from 'primevue/select';
import Button from 'primevue/button';

export default {
    name:"DashPedidos",
    components: {
        Select,
        Button
    },
    data(){
        return{
            pizzas: [],
            status: []
        }
    },
    methods:{
        async getPedidos(){
            this.pizzas = await fetchPizzas()
            this.getStatus()
        },
        async getStatus(){
            this.status = await fetchStatus()
        },
        async updatePizza(event, id){
            await updatePizzaStatus(id, event.target.value)
            this.getPedidos();
        },
        async updatePizzaValue(id, statusText){
            await updatePizzaStatus(id, statusText)
            this.getPedidos();
        },
        async deletePizza(id){
            await deletePizzaApi(id)
            this.getPedidos();
        },
        getStatusClass(status) {
            switch(status) {
                case 'Solicitado': return 'status-solicitado';
                case 'Em produção': return 'status-producao';
                case 'Saiu para entrega': return 'status-entrega';
                case 'Finalizado': return 'status-finalizado';
                default: return '';
            }
        }
    },
    mounted(){
        this.getPedidos()
    }
}



</script>

<style scoped>

    #pizza-table {
        max-width: 1200px;
        margin: 0 auto;
    }

    #pizza-table-heading,
    #pizza-table-rows,
    .pizza-table-row {
        display: flex;
        flex-wrap: wrap;
    }

    #pizza-table-heading {
        font-weight: bold;
        padding: 12px;
        border-bottom: 3px solid var(--border-color);
    }

    .pizza-table-row {
        width: 100%;
        padding: 12px;
        border-bottom: 1px solid var(--border-color);
    }

    #pizza-table-heading > div,
    .pizza-table-row > div {
        flex: 1;
        padding-right: 10px;
    }

    #pizza-table-heading .order-id,
    .pizza-table-row .order-number {
        flex: 0 0 10%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding-right: 10px;
    }

    .acoes-cell {
        display: flex;
        flex-direction: column;
        gap: 10px;
        align-items: flex-start;
    }

    .status-row {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        max-width: 180px;
    }

    :deep(.status-solicitado) {
        background-color: rgba(243, 156, 18, 0.15) !important;
        border-color: #f39c12 !important;
    }
    :deep(.status-solicitado .p-select-label) {
        color: #f39c12 !important;
        font-weight: bold;
    }

    :deep(.status-producao) {
        background-color: rgba(52, 152, 219, 0.15) !important;
        border-color: #3498db !important;
    }
    :deep(.status-producao .p-select-label) {
        color: #3498db !important;
        font-weight: bold;
    }

    :deep(.status-entrega) {
        background-color: rgba(155, 89, 182, 0.15) !important;
        border-color: #9b59b6 !important;
    }
    :deep(.status-entrega .p-select-label) {
        color: #9b59b6 !important;
        font-weight: bold;
    }

    :deep(.status-finalizado) {
        background-color: rgba(46, 204, 113, 0.15) !important;
        border-color: #2ecc71 !important;
    }
    :deep(.status-finalizado .p-select-label) {
        color: #2ecc71 !important;
        font-weight: bold;
    }

    .mobile-label { display: none; }

    @media (max-width: 768px) {
        #pizza-table-heading { display: none; }

        .pizza-table-row {
            flex-direction: column;
            background-color: var(--bg-primary);
            border-bottom: none;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow);
            margin-bottom: 1.5rem;
            padding: 1.5rem;
        }

        #pizza-table-heading div,
        .pizza-table-row div,
        #pizza-table-heading .order-id,
        .pizza-table-row .order-number {
            width: 100%;
        }

        .pizza-table-row div {
            margin-bottom: 0.8rem;
            display: flex;
            align-items: center;
        }

        .opcionais-cell {
            align-items: flex-start !important;
        }
        .opcionais-cell ul { margin-left: 0.5rem; }

        .acoes-cell {
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 1px solid var(--bg-secondary);
            flex-wrap: wrap;
        }

        .mobile-label {
            display: inline-block;
            font-weight: bold;
            color: var(--primary);
            width: 100px;
        }
    }
  
</style>
