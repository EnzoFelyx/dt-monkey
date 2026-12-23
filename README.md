# DT Money

Aplicativo mobile de controle financeiro em React Native, com autenticação JWT, filtros combinados e listagem paginada de transações.

**Português** · [English](README.en.md)

![Expo](https://img.shields.io/badge/Expo-58-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![NativeWind](https://img.shields.io/badge/NativeWind-4.2-38BDF8?logo=tailwindcss&logoColor=white)
![React Navigation](https://img.shields.io/badge/React_Navigation-7-6B52AE)

## Telas

| Login | Transações | Nova transação | Filtros |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/login.png" width="200" alt="Tela de login"> | <img src="docs/screenshots/home.png" width="200" alt="Lista de transações com resumo"> | <img src="docs/screenshots/nova-transacao.png" width="200" alt="Bottom sheet de nova transação"> | <img src="docs/screenshots/filtros.png" width="200" alt="Filtros por data, categoria e tipo"> |

## Sobre o Projeto

Um app para registrar entradas e saídas e acompanhar o saldo, consumindo uma API REST com autenticação JWT.

- **Conta** com cadastro, login e sessão persistida no dispositivo
- **Transações** de receita ou despesa, com descrição, valor e categoria
- **Resumo** de total, receitas e despesas no cabeçalho
- **Busca e filtros** por texto, intervalo de datas, categoria e tipo
- **Edição e exclusão** por swipe no card da transação
- **Histórico paginado**, carregado conforme a rolagem

O estado global é organizado em quatro Context APIs, cada uma com uma responsabilidade: autenticação, transações e filtros, bottom sheet de criação/edição e mensagens de feedback.

## Stack

| Tecnologia | Versão | Papel no projeto |
|------------|--------|------------------|
| React Native | 0.88.2 | Base do aplicativo |
| Expo | ~58.1.3 | Plataforma e build |
| TypeScript | ~6.0.3 | Tipagem estática |
| React Navigation | ^7.12.3 | Navegação em pilha, com rotas públicas e privadas |
| NativeWind | ^4.2.3 | Estilo utilitário com Tailwind |
| React Hook Form + Yup | ^7.72.1 / ^1.7.1 | Formulários e validação por schema |
| Axios | ^1.20.0 | Cliente HTTP, com token injetado por interceptor |
| Gorhom Bottom Sheet | ^5.2.10 | Formulário de criação e edição de transação |
| Reanimated + Gesture Handler | 4.7.1 / ~3.3.0 | Swipe nos cards e animações |
| AsyncStorage | 2.2.0 | Persistência da sessão |
| date-fns | ^4.1.0 | Formatação e filtro por data |

## Como Rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) 22.13 ou superior
- [Yarn](https://yarnpkg.com/) ou npm
- [Android Studio](https://developer.android.com/studio) ou [Xcode](https://developer.apple.com/xcode/) (iOS apenas em macOS)

### Backend

O app consome a API REST do desafio, mantida pela Rocketseat:

**[rocketseat-education/dt-money-react-native-backend](https://github.com/rocketseat-education/dt-money-react-native-backend)**

Suba o backend antes do app. Por padrão a API roda na porta `3001`.

### Instalação

```bash
git clone https://github.com/EnzoFelyx/dt-monkey.git
cd dt-monkey
yarn
```

O endereço da API fica em [dt-money.ts](src/shared/api/dt-money.ts). No iOS o padrão é `http://localhost:3001`; no Android, troque `YOUR_IP` pelo IP local da sua máquina.

### Execução

```bash
yarn start     # servidor de desenvolvimento
yarn android   # executa no Android
yarn ios       # executa no iOS (apenas macOS)
yarn web       # executa na web
```

### Testes

```bash
yarn typecheck      # checagem de tipos
yarn test           # testes
yarn test:coverage  # testes com cobertura
```

Os testes abrem o app com a API simulada, então não precisam do backend. A checagem de tipos e os testes também rodam no GitHub Actions a cada PR.

## Estrutura do Projeto

```
src/
├── components/     # Componentes reutilizáveis: Button, Input, Header, Snackbar, NewTransaction…
├── context/        # Contextos de auth, transações, bottom sheet e snackbar
├── routes/         # Rotas públicas (Login, Registro) e privadas (Home)
├── screens/        # Telas: Home, Login, Register, Loading
├── shared/
│   ├── api/        # Cliente Axios e tratamento de erro
│   ├── services/   # Chamadas à API
│   ├── hooks/      # Hooks customizados
│   ├── interfaces/ # Tipagens de domínio e de HTTP
│   ├── enums/      # Tipos de transação
│   ├── helpers/    # Classes e funções auxiliares
│   ├── testing/    # API simulada e dados dos testes
│   └── utils/      # Funções utilitárias
└── styles/         # CSS global do Tailwind
```

## Funcionalidades

- **Autenticação** com validação por schema e sessão persistida em AsyncStorage
- **Rotas protegidas**, separando Login/Registro da Home
- **Criar transações** de receita ou despesa, com descrição, valor e categoria
- **Editar transações** pelo swipe no card
- **Excluir transações** com confirmação em modal
- **Busca por texto** e **filtros** por intervalo de datas, categoria e tipo
- **Resumo financeiro** com total, receitas e despesas
- **Paginação** progressiva da lista
- **Feedback visual** por Snackbar a cada ação

## Próximos Passos

São objetivos de longo prazo: este é um projeto de demonstração, e é para cá que eu o levaria.

- **Máquina do tempo do dinheiro** — simular "e se eu financiar um carro?" e comparar o saldo daqui a 1, 5 e 10 anos.
- **Finanças no piloto automático** — as transações chegam do banco pelo Open Finance, e a IA organiza as categorias.
- **Converse com o seu dinheiro** — perguntar "quanto gastei com delivery desde março?" e receber um aviso antes de o mês apertar.

### Lacunas conhecidas

- **Endereço da API por variável de ambiente** (`EXPO_PUBLIC_API_URL`), em vez de editar o código para rodar no Android
- **Build distribuível** com EAS Build, gerando um APK para download direto

## Autor

**Enzo Felix** — Engenheiro de software com foco em IA

[Portfólio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)

---

Desenvolvido a partir de um projeto da [Rocketseat](https://www.rocketseat.com.br/).
