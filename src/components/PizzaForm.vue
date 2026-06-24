<template>  

    <div>
        <Message :msg="msg" v-if="msg"/>
        <div>
            <form id="pizza-form" @submit.prevent="submitForm">
                <div class="input-container">
                    <label class="section-title" for="nome">Nome do cliente:</label>
                    <InputText id="nome" name="nome" v-model="nome" v-bind="nomeAttrs" placeholder="Digite o seu nome" :invalid="!!errors.nome" style="width: 100%" />
                    <span class="erro" v-if="errors.nome">{{ errors.nome }}</span>
                </div>
                <div class="input-container">
                    <label class="section-title">Escolha a massa:</label>
                    <div class="cards-wrapper">
                        <div class="flavor-card" v-for="m in massas" :key="m.id">
                            <input type="radio" :id="'massa-' + m.id" name="massa" v-model="massa" v-bind="massaAttrs" :value="m.tipo" hidden>
                            <label :for="'massa-' + m.id" class="flavor-label">
                                <span class="flavor-name" style="margin-bottom: 0;">{{ m.tipo }}</span>
                            </label>
                        </div>
                    </div>
                    <span class="erro" v-if="errors.massa">{{ errors.massa }}</span>
                </div>
                <div class="input-container">
                    <label class="section-title">Escolha o sabor:</label>
                    <div class="cards-wrapper">
                        <div class="flavor-card" v-for="s in sabores" :key="s.id">
                            <input type="radio" :id="'sabor-' + s.id" name="sabor" v-model="sabor" v-bind="saborAttrs" :value="s.tipo" hidden>
                            <label :for="'sabor-' + s.id" class="flavor-label">
                                <span class="flavor-name">{{ s.tipo }}</span>
                                <span class="flavor-price">R$ {{ s.preco ? s.preco.toFixed(2).replace('.', ',') : '0,00' }}</span>
                            </label>
                        </div>
                    </div>
                    <span class="erro" v-if="errors.sabor">{{ errors.sabor }}</span>
                </div>
                <div class="input-container">
                    <label class="section-title">Selecione os opcionais:</label>
                    <div class="checkboxes-wrapper">
                        <div class="checkbox-container" v-for="opcional in opcionaisdata" :key="opcional.id">
                            <input type="radio" :id="'opcional-' + opcional.id" name="opcional" v-model="opcionalSelecionado" v-bind="opcionalAttrs" :value="opcional.tipo" hidden>
                            <label :for="'opcional-' + opcional.id" class="pill-label">{{opcional.tipo}}</label>
                        </div>
                    </div>
                    <span class="erro" v-if="errors.opcionalSelecionado">{{ errors.opcionalSelecionado }}</span>
                </div>
                <div class="input-container">
                    <label class="section-title">Como deseja receber?</label>
                    <div class="checkboxes-wrapper">
                        <div class="checkbox-container">
                            <input type="radio" id="retirada" value="retirada" v-model="modoEntrega" v-bind="modoEntregaAttrs" hidden />
                            <label for="retirada" class="pill-label">Retirada na loja</label>
                        </div>
                        <div class="checkbox-container">
                            <input type="radio" id="delivery" value="delivery" v-model="modoEntrega" v-bind="modoEntregaAttrs" hidden />
                            <label for="delivery" class="pill-label">Delivery</label>
                        </div>
                    </div>
                    <span class="erro" v-if="errors.modoEntrega">{{ errors.modoEntrega }}</span>
                </div>

                <div v-if="modoEntrega === 'delivery'" class="input-container endereco-container">
                    <label class="section-title">Endereço de entrega</label>
                    
                    <InputText v-model="rua" v-bind="ruaAttrs" placeholder="Rua" :invalid="!!errors['endereco.rua']" style="margin-bottom: 10px;" />
                    <span class="erro" v-if="errors['endereco.rua']">{{ errors['endereco.rua'] }}</span>
                    
                    <div style="display: flex; gap: 10px; margin-bottom: 10px;">
                        <div style="flex: 1; display: flex; flex-direction: column;">
                            <InputText v-model="numero" v-bind="numeroAttrs" placeholder="Número" :invalid="!!errors['endereco.numero']" style="width: 100%" />
                            <span class="erro" v-if="errors['endereco.numero']">{{ errors['endereco.numero'] }}</span>
                        </div>
                        <div style="flex: 1; display: flex; flex-direction: column;">
                            <InputText v-model="complemento" v-bind="complementoAttrs" placeholder="Complemento" style="width: 100%" />
                        </div>
                    </div>
                    
                    <InputText v-model="bairro" v-bind="bairroAttrs" placeholder="Bairro" :invalid="!!errors['endereco.bairro']" />
                    <span class="erro" v-if="errors['endereco.bairro']">{{ errors['endereco.bairro'] }}</span>
                </div>

                <div class="checkbox-container" style="display: flex; flex-direction: row; align-items: center; gap: 10px; margin-bottom: 20px;">
                    <input type="checkbox" id="agendar" name="agendar" v-model="agendar" v-bind="agendarAttrs" style="width: 20px; height: 20px;">
                    <label for="agendar" style="margin: 0; font-weight: bold; cursor: pointer;">Agendar pedido</label>
                </div>
                <div class="input-container" v-if="agendar" style="display: flex; gap: 10px;">
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <label for="dataAgendada">Data:</label>
                        <DatePicker id="dataAgendada" name="dataAgendada" v-model="dataAgendada" v-bind="dataAgendadaAttrs" :minDate="new Date()" :invalid="!!errors.dataAgendada" style="width: 100%" dateFormat="dd/mm/yy" placeholder="Selecione a data" />
                        <span class="erro" v-if="errors.dataAgendada">{{ errors.dataAgendada }}</span>
                    </div>
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <label for="horaAgendada">Hora:</label>
                        <Select id="horaAgendada" name="horaAgendada" v-model="horaAgendada" v-bind="horaAgendadaAttrs" :options="horariosDisponiveis" :invalid="!!errors.horaAgendada" style="width: 100%" placeholder="Selecione" />
                        <span class="erro" v-if="errors.horaAgendada">{{ errors.horaAgendada }}</span>
                    </div>
                </div>
                <div class="input-container" style="margin-top: 1rem;">
                    <Button type="submit" label="Criar minha pizza!" style="width: 100%; justify-content: center; font-weight: bold; font-size: 1.1rem; padding: 1rem;" />
                </div>
            </form>
        </div>
    </div>
</template>

<script>
import Message from './Message.vue'
import { fetchIngredientes, createPizza } from '@/services/api'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { pedidoSchema } from '@/schemas/pedidoSchema'
import { computed } from 'vue'

import InputText from 'primevue/inputtext';
import DatePicker from 'primevue/datepicker';
import Select from 'primevue/select';
import Button from 'primevue/button';

export default {
    name:"PizzaForm",
    components: {
        Message,
        InputText,
        DatePicker,
        Select,
        Button
    },
    setup() {
        const { errors, handleSubmit, resetForm, defineField } = useForm({
            validationSchema: toTypedSchema(pedidoSchema),
            initialValues: {
                sabor: '',
                massa: '',
                opcionalSelecionado: '',
                nome: '',
                agendar: false,
                dataAgendada: '',
                horaAgendada: '',
                modoEntrega: 'retirada',
                endereco: {
                    rua: '',
                    numero: '',
                    complemento: '',
                    bairro: ''
                }
            }
        })

        const [sabor, saborAttrs] = defineField('sabor')
        const [massa, massaAttrs] = defineField('massa')
        const [opcionalSelecionado, opcionalAttrs] = defineField('opcionalSelecionado')
        const [nome, nomeAttrs] = defineField('nome')
        const [agendar, agendarAttrs] = defineField('agendar')
        const [dataAgendada, dataAgendadaAttrs] = defineField('dataAgendada')
        const [horaAgendada, horaAgendadaAttrs] = defineField('horaAgendada')
        const [modoEntrega, modoEntregaAttrs] = defineField('modoEntrega')
        const [rua, ruaAttrs] = defineField('endereco.rua')
        const [numero, numeroAttrs] = defineField('endereco.numero')
        const [complemento, complementoAttrs] = defineField('endereco.complemento')
        const [bairro, bairroAttrs] = defineField('endereco.bairro')

        const todayDate = computed(() => {
            const hoje = new Date();
            // Retorna formato YYYY-MM-DD local
            const offset = hoje.getTimezoneOffset()
            const localDate = new Date(hoje.getTime() - (offset*60*1000))
            return localDate.toISOString().split('T')[0]
        });

        const horariosDisponiveis = computed(() => {
            const horarios = [];
            const hoje = new Date();
            const dataSelecionadaVal = dataAgendada.value;
            
            const horaAbertura = 20;
            const minAbertura = 0;
            const horaFechamento = 22;
            const minFechamento = 30;
            const tempoDePreparoMin = 40; 

            let isHoje = false;
            if (dataSelecionadaVal) {
                let dataSelecionada;
                if (typeof dataSelecionadaVal === 'string') {
                    const partes = dataSelecionadaVal.split('-');
                    dataSelecionada = new Date(partes[0], partes[1] - 1, partes[2]);
                } else {
                    dataSelecionada = dataSelecionadaVal;
                }
                isHoje = (dataSelecionada.getDate() === hoje.getDate() &&
                          dataSelecionada.getMonth() === hoje.getMonth() &&
                          dataSelecionada.getFullYear() === hoje.getFullYear());
            }

            for (let h = horaAbertura; h <= horaFechamento; h++) {
                for (let m = 0; m < 60; m += 15) {
                    if (h === horaAbertura && m < minAbertura) continue;
                    if (h === horaFechamento && m > minFechamento) break;

                    const horaMinutoAtual = h * 60 + m;

                    if (isHoje) {
                        const agoraMinutos = hoje.getHours() * 60 + hoje.getMinutes();
                        if (horaMinutoAtual < (agoraMinutos + tempoDePreparoMin)) {
                            continue;
                        }
                    }

                    const horaStr = h.toString().padStart(2, '0');
                    const minStr = m.toString().padStart(2, '0');
                    horarios.push(`${horaStr}:${minStr}`);
                }
            }
            return horarios;
        });

        return {
            errors, handleSubmit, resetForm,
            sabor, saborAttrs, massa, massaAttrs, 
            opcionalSelecionado, opcionalAttrs, nome, nomeAttrs,
            agendar, agendarAttrs, dataAgendada, dataAgendadaAttrs, horaAgendada, horaAgendadaAttrs,
            modoEntrega, modoEntregaAttrs, rua, ruaAttrs, numero, numeroAttrs,
            complemento, complementoAttrs, bairro, bairroAttrs,
            horariosDisponiveis, todayDate
        }
    },
    data(){
        return {
            massas: [],
            sabores: [],
            opcionaisdata: [],
            msg: null
        }    
    },
    methods: {
        async getIngredientes() {
            const data = await fetchIngredientes();
            this.massas = data.massas || [];
            this.sabores = data.sabores || [];
            this.opcionaisdata = data.opcionais || [];
        },
        formatDate(date) {
            if (!date) return '';
            if (typeof date === 'string') return date;
            const offset = date.getTimezoneOffset();
            const local = new Date(date.getTime() - (offset * 60 * 1000));
            return local.toISOString().split('T')[0];
        },
        submitForm(e){
            const submitProcess = this.handleSubmit(async (values) => {
                const dataFormatada = this.formatDate(values.dataAgendada);
                const data = {
                    nome: values.nome,
                    massa: values.massa,
                    sabor: values.sabor,
                    opcionais: values.opcionalSelecionado ? [values.opcionalSelecionado] : [],
                    agendar: values.agendar,
                    dataHoraAgendada: values.agendar ? `${dataFormatada}T${values.horaAgendada}` : null,
                    modoEntrega: values.modoEntrega,
                    endereco: values.modoEntrega === 'retirada' ? null : values.endereco,
                    status: "Solicitado"
                }

                const res = await createPizza(data);

                this.msg = `Pedido nº ${res.id} realizado com sucesso!`

                setTimeout(()=> this.msg = "", 3000)

                //limpar
                this.resetForm()
            });
            submitProcess(e);
        }
    },
    mounted () {
        this.getIngredientes()
    }
}
</script>

<style scoped>
  #pizza-form {
    max-width: 600px;
    margin: 2rem auto;
    padding: 2rem;
    background: var(--bg-secondary);
    border-radius: var(--border-radius);
    box-shadow: var(--shadow);
  }

  .input-container {
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;
  }

  .erro {
    color: #ff6b6b;
    font-size: 0.85rem;
    margin-top: 0.5rem;
    display: block;
  }

  .input-error {
    border-color: #ff6b6b !important;
    box-shadow: 0 0 0 1px rgba(255, 107, 107, 0.3) !important;
  }

  .section-title {
    font-weight: bold;
    margin-bottom: 15px;
    color: var(--text-primary);
    padding: 5px 10px;
    border-left: 4px solid var(--primary);
    font-family: var(--font-heading);
    display: block;
  }

  .cards-wrapper {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 1rem;
    margin-top: 0.5rem;
  }

  .flavor-label {
    background: var(--bg-input);
    border: 2px solid transparent;
    padding: 1rem;
    border-radius: var(--border-radius);
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    transition: .3s;
    height: 100%;
  }

  .flavor-label:hover {
    border-color: var(--border-color);
    background: var(--bg-primary);
  }

  .flavor-name {
    font-weight: bold;
    color: var(--text-primary);
    margin-bottom: 0.5rem;
    font-size: 0.95rem;
  }

  .flavor-price {
    color: var(--primary);
    font-weight: bold;
    font-size: 1.1rem;
  }

  input[type="radio"]:checked + .flavor-label {
    background: rgba(252,186,3,0.1);
    border-color: var(--primary);
  }

  input[type="radio"]:checked + .flavor-label .flavor-name {
    color: var(--primary);
  }

  .checkboxes-wrapper {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .pill-label {
    background: var(--bg-input);
    padding: 0.5rem 1rem;
    border-radius: 50px;
    cursor: pointer;
    color: var(--text-primary);
    display: inline-block;
    margin-bottom: 0;
    transition: .3s;
  }

  input[type="radio"]:checked + .pill-label {
    border: 1px solid var(--primary);
    box-shadow: 0 0 0 2px rgba(252,186,3,0.3);
  }

  @media (max-width: 600px) {
    #pizza-form {
      padding: 1.5rem;
      margin: 1rem;
    }
  }
</style>
