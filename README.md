# 🍕 ProjetoPizza

Um sistema completo de pedidos para pizzarias artesanais focado em uma experiência premium. Este projeto engloba um formulário interativo de montagem e agendamento de pizzas para os clientes e um painel gerencial robusto para os pizzaiolos.

## 🌟 Funcionalidades Principais

- **Montagem de Pedidos:** Interface responsiva para o cliente escolher a massa, sabor e opcionais de sua pizza.
- **Modos de Entrega:** Suporte inteligente para `Retirada na loja` e `Delivery`. Se a opção Delivery for selecionada, os campos de endereço tornam-se visíveis e obrigatórios.
- **Agendamento Inteligente:** Opcional de agendamento de entrega. O calendário (localizado para `pt-BR`) previne agendamentos no passado, aplica uma margem de segurança de preparo (+40 min) para pedidos do dia atual e limita os horários disponíveis ao expediente da pizzaria (20:00 às 22:30).
- **Validação Robusta:** O formulário possui regras estritas de preenchimento garantidas via `Zod` em conjunto com o `VeeValidate`, bloqueando submissões incompletas com alertas visuais dinâmicos em cada campo.
- **Dashboard Analítico e Gerencial:**
  - Gráficos integrados (`Chart.js`) demonstrando KPIs de vendas e os sabores favoritos.
  - Tabela responsiva de gerenciamento de pedidos ativos com alteração rápida de status ("Solicitado", "Em produção", "Saiu para entrega", "Finalizado").
  - Identificação visual imediata do modo de entrega e endereço do cliente na tela do pizzaiolo.
- **Design Premium:** Sistema construído aproveitando as fundações e animações do `PrimeVue` com o refinado tema _Aura Dark_, injetando a paleta de cores (Amarelo Dourado) exclusiva da marca.

---

## 🛠 Tecnologias Utilizadas

Este projeto foi construído utilizando as ferramentas mais modernas do ecossistema front-end:

- **[Vue 3](https://vuejs.org/)** (Composition API via `setup()`)
- **[PrimeVue (v4)](https://primevue.org/)** + **Aura Theme** para os componentes de interface (Calendários, Dropdowns, Botões e Inputs)
- **[VeeValidate](https://vee-validate.logaretm.com/) & [Zod](https://zod.dev/)** para schema validation
- **[Vue Chart.js](https://vue-chartjs.org/)** para painéis analíticos
- **[json-server](https://github.com/typicode/json-server)** como backend simulado / API RESTful local

---

## 🚀 Como Executar o Projeto Localmente

Siga o passo a passo abaixo para rodar a aplicação em seu ambiente:

### 1. Pré-requisitos
Você precisará ter o **[Node.js](https://nodejs.org/en/)** instalado (versão LTS recomendada).

### 2. Instalação das Dependências
Clone o repositório, navegue até a raiz do projeto e instale as bibliotecas necessárias:
```bash
npm install
```

### 3. Rodando o Backend (API)
Como o projeto utiliza um backend mockado (`json-server`) para persistir os pedidos, abra um terminal e rode:
```bash
npm run backend
```
> O servidor rodará os dados presentes em `db/db.json` e ficará escutando requisições na porta 3000 (ou equivalente configurada).

### 4. Rodando o Frontend (Vue)
Abra um **segundo** terminal (mantendo o backend rodando no primeiro) e inicie o servidor de desenvolvimento do Vue:
```bash
npm run serve
```
Acesse `http://localhost:8080/` no seu navegador para utilizar a aplicação.

---

## 📂 Estrutura Principal do Projeto

```text
projpizza/
├── db/
│   └── db.json                # Banco de dados simulado da API
├── src/
│   ├── components/            # Componentes visuais do Vue (PizzaForm, DashPedidos, etc)
│   ├── composables/           # Composable functions (ex: Controle de Tema Claro/Escuro)
│   ├── router/                # Rotas do Vue Router (Home, Dashboard, etc)
│   ├── schemas/               # Schemas de validação Zod (pedidoSchema.js)
│   ├── services/              # Serviços de comunicação HTTP com a API
│   ├── App.vue                # Componente raiz
│   └── main.js                # Ponto de entrada e configuração global do PrimeVue
└── package.json
```

---

*Desenvolvido com carinho para elevar o padrão das pizzarias delivery.* 🍕
