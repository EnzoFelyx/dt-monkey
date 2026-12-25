# DT Money

App de controle financeiro em React Native: registre entradas e saídas, filtre o que quiser e acompanhe o saldo.

**Português** · [English](README.en.md)

[![CI](https://github.com/EnzoFelyx/dt-monkey/actions/workflows/ci.yml/badge.svg)](https://github.com/EnzoFelyx/dt-monkey/actions/workflows/ci.yml)
![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![NativeWind](https://img.shields.io/badge/NativeWind-38BDF8?logo=tailwindcss&logoColor=white)

| Transações | Nova transação | Filtros |
|:---:|:---:|:---:|
| <img src="docs/screenshots/home.png" width="230" alt="Lista de transações com o resumo de entradas e saídas no topo"> | <img src="docs/screenshots/nova-transacao.png" width="230" alt="Folha para criar uma transação de entrada ou saída"> | <img src="docs/screenshots/filtros.png" width="230" alt="Filtros por data, categoria e tipo"> |

> **Situação:** pronto. É um projeto de estudo, feito a partir de um projeto da Rocketseat, e precisa do backend dela rodando na sua máquina.

## O que faz

- **Entradas e saídas:** descrição, valor e categoria, criadas numa folha que sobe de baixo.
- **Resumo no topo:** total, entradas e saídas, que acompanham os filtros.
- **Busca e filtros:** por texto, intervalo de datas, categoria e tipo, todos combinados.
- **Editar e apagar com um deslize:** apagar sempre pede confirmação.
- **Lista paginada:** as transações chegam aos poucos, conforme a rolagem.
- **Conta:** cadastro e login, com a sessão guardada no aparelho.

## Decisões técnicas

### Só a resposta mais nova vale

Trocar de filtro rápido dispara várias buscas, e a mais antiga pode chegar por último. Cada busca recebe um número, e o app descarta a resposta que não é da mais recente. A página carregada durante a troca também é descartada.

**O que pesou:** é um controle a mais no contexto. Sem ele, a lista poderia mostrar o resultado de um filtro que já não está ativo.

### Salvar e atualizar são erros diferentes

Se a transação foi gravada, mas a lista não recarregou, o app diz exatamente isso e fecha o formulário.

**O que pesou:** uma mensagem única de erro seria mais simples, mas faria a pessoa salvar de novo e duplicar a transação.

### Filtro escolhido não é filtro aplicado

A escolha em andamento fica no painel. O contexto guarda só os filtros aplicados, e a busca acontece ao confirmar.

**O que pesou:** são dois estados para manter. Em troca, marcar três categorias gera uma requisição, e não três.

### Quatro contextos, uma função cada

Conta, transações, folha de criação e avisos têm cada um o seu contexto, só com o que o React oferece.

**O que pesou:** não há biblioteca de estado para aprender, mas o cache e a paginação ficam por conta do código do app.

## Qualidade

- **Mais de 60 testes** de telas, contextos e serviços. Eles abrem o app com a API simulada, então não precisam do backend.
- **CI em todo PR:** tipos e testes.

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) 22.13 ou superior e [Yarn](https://yarnpkg.com/)
- [Android Studio](https://developer.android.com/studio) ou [Xcode](https://developer.apple.com/xcode/) (iOS apenas em macOS)
- O [backend do projeto](https://github.com/rocketseat-education/dt-money-react-native-backend), da Rocketseat, rodando na porta `3001`

### Instalação

```bash
git clone https://github.com/EnzoFelyx/dt-monkey.git
cd dt-monkey
yarn
```

No simulador do iOS e no emulador do Android, o app já encontra a API da sua máquina. Num celular físico, copie o [.env.example](.env.example) para `.env` e ajuste o endereço:

```bash
EXPO_PUBLIC_API_URL=http://SEU_IP:3001
```

### Execução

```bash
yarn ios            # gera o projeto nativo e roda no iOS
yarn android        # o mesmo, no Android
yarn start          # servidor de desenvolvimento (com o app já instalado)
yarn test           # testes
yarn test:coverage  # testes com cobertura
yarn typecheck      # checagem de tipos
```

## Stack e estrutura

| Tecnologia | Papel no projeto |
|---|---|
| React Native, Expo e TypeScript | Base do app |
| React Navigation | Navegação, com rotas públicas e privadas |
| Axios | Chamadas à API, com o token posto por um interceptor |
| React Hook Form e Yup | Formulários e validação |
| Gorhom Bottom Sheet | Folha de criar e editar transação |
| Reanimated e Gesture Handler | Deslize nos cards |
| NativeWind | Estilo com classes do Tailwind |
| Jest e Testing Library | Testes |

```
src/
├── components/     # Componentes reutilizáveis: Button, Input, Header, Snackbar, NewTransaction…
├── context/        # Conta, transações, folha de criação e avisos
├── routes/         # Rotas públicas (Login, Registro) e privadas (Home)
├── screens/        # Telas: Home, Login, Register, Loading
├── shared/         # API, serviços, hooks, tipos e a API simulada dos testes
└── styles/         # CSS global do Tailwind
```

## Limites conhecidos

- O app depende do backend rodando na sua máquina.
- O token fica no AsyncStorage, sem criptografia, e não se renova sozinho.
- Não há APK para baixar.

## Próximos passos

São objetivos de longo prazo: este é um projeto de demonstração, e é para cá que eu o levaria.

- **Máquina do tempo do dinheiro:** simular "e se eu financiar um carro?" e comparar o saldo daqui a 1, 5 e 10 anos.
- **Finanças no piloto automático:** as transações chegam do banco pelo Open Finance, e a IA organiza as categorias.
- **Converse com o seu dinheiro:** perguntar "quanto gastei com delivery desde março?" e receber um aviso antes de o mês apertar.

## Créditos

Feito a partir de um projeto da [Rocketseat](https://www.rocketseat.com.br/), que também mantém a API.

## Licença

[MIT](LICENSE) © Enzo Felix

## Autor

**Enzo Felix**, engenheiro de software com foco em IA

[Portfólio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)
