# DT Money

Aplicativo didático mobile para gerenciamento de transações financeiras, desenvolvido a partir de um projeto da [Rocketseat](https://www.rocketseat.com.br/).

## Sobre o Projeto

O DT Money é uma aplicação mobile que permite aos usuários registrarem e acompanharem suas transações financeiras de forma organizada. Com ele, você pode:

- Criar uma conta e autenticar-se com segurança
- Registrar transações de entrada (receita) e saída (despesa)
- Categorizar cada transação
- Visualizar o resumo consolidado (total, receitas e despesas)
- Filtrar transações por data, categoria e tipo
- Editar e remover transações existentes
- Consultar o histórico paginado de transações
- Pesquisar transações por texto

## Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| React Native | 0.81.5 | Framework para desenvolvimento mobile |
| TypeScript | 5.9.2 | Superset JavaScript com tipagem estática |
| Expo | ~54.0.33 | Plataforma para desenvolvimento React Native |
| React | 19.1.0 | Biblioteca para construção de interfaces |
| NativeWind | ^4.2.3 | Tailwind CSS para React Native |

## Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina as seguintes ferramentas:

- [Node.js](https://nodejs.org/en/) (versão 18 ou superior recomendada)
- [npm](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- [Android Studio](https://developer.android.com/studio) (para emulador Android) ou [Xcode](https://developer.apple.com/xcode/) (para emulador iOS - apenas macOS)
- Dispositivo físico com [Expo Go](https://expo.dev/client) instalado (opcional)
- Backend da aplicação em execução (API REST em `localhost:3001`)

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Acesse a pasta do projeto
cd dt-money-app

# Instale as dependências
npm install
```

## Executando o Projeto

```bash
# Iniciar o servidor de desenvolvimento
npm start

# Executar no Android
npm run android

# Executar no iOS (apenas macOS)
npm run ios

# Executar na Web
npm run web
```

> **Atenção:** O aplicativo consome uma API REST externa. Certifique-se de que o backend esteja rodando em `localhost:3001` (iOS) ou `YOUR_IP:3001` (Android). Atualize o endereço em `src/shared/api/dt-money.ts` conforme o seu ambiente.

## Estrutura do Projeto

```
dt-money-app/
├── src/
│   ├── assets/                     # Imagens e ícones
│   ├── components/                 # Componentes reutilizáveis
│   │   ├── AuthHeader/
│   │   ├── Button/
│   │   ├── DismissKeyboard/
│   │   ├── ErrorMessage/
│   │   ├── Header/
│   │   ├── Input/
│   │   ├── NewTransaction/
│   │   ├── SelectCategoryModal/
│   │   ├── SelectType/
│   │   └── Snackbar/
│   ├── context/                    # Gerenciamento de estado global
│   │   ├── auth.context.tsx
│   │   ├── bottomsheet.context.tsx
│   │   ├── snackbar.context.tsx
│   │   └── transactions.context.tsx
│   ├── routes/                     # Configuração de navegação
│   │   ├── PrivateRoutes/
│   │   ├── PublicRoutes/
│   │   └── index.tsx
│   ├── screens/                    # Telas da aplicação
│   │   ├── Home/                   # Listagem e filtros de transações
│   │   ├── Loading/
│   │   ├── Login/
│   │   └── Register/
│   ├── shared/
│   │   ├── api/                    # Configuração do Axios
│   │   ├── enums/                  # Enumerações (tipos de transação)
│   │   ├── helpers/                # Classes e funções auxiliares
│   │   ├── hooks/                  # Hooks customizados
│   │   ├── interfaces/             # Tipagens TypeScript
│   │   ├── services/               # Serviços de comunicação com a API
│   │   └── utils/                  # Funções utilitárias
│   └── styles/
│       └── global.css              # Estilos globais Tailwind
├── App.tsx                         # Componente raiz
├── index.ts                        # Entry point
├── app.json                        # Configurações do Expo
├── tailwind.config.js              # Configurações do Tailwind
├── tsconfig.json                   # Configurações do TypeScript
└── babel.config.js                 # Configurações do Babel
```

## Bibliotecas Utilizadas

### Navegação
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| @react-navigation/native | ^7.2.2 | Navegação entre telas |
| @react-navigation/stack | ^7.8.10 | Navegação em pilha |
| react-native-screens | ~4.16.0 | Telas nativas otimizadas |
| react-native-safe-area-context | ~5.6.0 | Gerenciamento de área segura |

### Interface e Componentes
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| nativewind | ^4.2.3 | Tailwind CSS para React Native |
| tailwindcss | ^3.4.19 | Framework de estilos utilitários |
| @expo/vector-icons | ^15.0.3 | Biblioteca de ícones |
| @gorhom/bottom-sheet | ^5.2.10 | Componente bottom sheet |
| react-native-reanimated | ~4.1.1 | Animações performáticas |
| react-native-gesture-handler | ~2.28.0 | Gestos e interações touch |
| react-native-currency-input | ^1.1.1 | Input formatado para valores monetários |
| react-native-edge-to-edge | ^1.8.1 | Layout de borda a borda |
| expo-status-bar | ~3.0.9 | Gerenciamento da barra de status |
| expo-checkbox | ~5.0.8 | Componente de checkbox |

### Formulários e Validação
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| react-hook-form | ^7.72.1 | Gerenciamento de formulários |
| @hookform/resolvers | ^5.2.2 | Integrações de validação |
| yup | ^1.7.1 | Schema de validação |

### Data e Datas
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| date-fns | ^4.1.0 | Manipulação e formatação de datas |
| @react-native-community/datetimepicker | ^9.1.0 | Seletor de data/hora nativo |
| react-native-modal-datetime-picker | ^18.0.0 | Modal para seleção de data |

### Comunicação e Persistência
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| axios | ^1.15.1 | Cliente HTTP |
| qs | ^6.15.1 | Serialização de query strings |
| @react-native-async-storage/async-storage | 2.2.0 | Armazenamento local de dados |

### Dependências de Desenvolvimento
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| @types/react | ~19.1.0 | Tipos TypeScript para React |
| typescript | ~5.9.2 | Compilador TypeScript |
| babel-plugin-module-resolver | ^5.0.3 | Resolução de aliases de importação |

## Funcionalidades

- **Autenticação**: Cadastro e login com validação de formulário e persistência de sessão via AsyncStorage
- **Rotas protegidas**: Separação entre rotas públicas (Login/Registro) e privadas (Home)
- **Criar Transações**: Registre receitas ou despesas com descrição, valor e categoria
- **Editar Transações**: Atualize dados de transações existentes via swipe na listagem
- **Remover Transações**: Exclua transações com confirmação via modal
- **Filtrar Transações**: Filtre por intervalo de datas, categoria e tipo (receita/despesa)
- **Resumo Financeiro**: Visualize total, receitas e despesas consolidados no cabeçalho
- **Paginação**: Carregamento progressivo da lista de transações
- **Notificações**: Feedback visual via Snackbar para ações do usuário

## Arquitetura

O gerenciamento de estado é feito via **Context API** com quatro contextos principais:

- **AuthContext**: Autenticação do usuário, token JWT e persistência de sessão
- **TransactionContext**: Lista de transações, categorias, filtros ativos e paginação
- **BottomSheetContext**: Controle de visibilidade do bottom sheet de criação/edição
- **SnackbarContext**: Exibição de mensagens de feedback ao usuário

## Ambiente
* [Android Studio](https://developer.android.com/studio/install)
* [Github](https://github.com/)
* [Visual Studio Code](https://code.visualstudio.com/)

## Autor

* **Enzo Felix** - *Mobile Developer* - [@enzofelyx](https://github.com/EnzoFelyx)
* Email: enzofelyx@gmail.com
* [Linkedin](https://www.linkedin.com/in/enzofelyx/)

---

# DT Money (English Version)

Educational mobile application for financial transaction management, developed based on a [Rocketseat](https://www.rocketseat.com.br/) project.

## About the Project

DT Money is a mobile application that allows users to record and track their financial transactions in an organized way. With it, you can:

- Create an account and authenticate securely
- Record income (revenue) and expense transactions
- Categorize each transaction
- View a consolidated summary (total, revenues, and expenses)
- Filter transactions by date, category, and type
- Edit and remove existing transactions
- Browse a paginated transaction history
- Search transactions by text

## Technologies Used

| Technology | Version | Description |
|------------|---------|-------------|
| React Native | 0.81.5 | Framework for mobile development |
| TypeScript | 5.9.2 | JavaScript superset with static typing |
| Expo | ~54.0.33 | Platform for React Native development |
| React | 19.1.0 | Library for building interfaces |
| NativeWind | ^4.2.3 | Tailwind CSS for React Native |

## Prerequisites

Before you begin, you will need to have the following tools installed on your machine:

- [Node.js](https://nodejs.org/en/) (version 18 or higher recommended)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- [Android Studio](https://developer.android.com/studio) (for Android emulator) or [Xcode](https://developer.apple.com/xcode/) (for iOS emulator - macOS only)
- Physical device with [Expo Go](https://expo.dev/client) installed (optional)
- Backend application running (REST API at `localhost:3001`)

## Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project folder
cd dt-money-app

# Install dependencies
npm install
```

## Running the Project

```bash
# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on Web
npm run web
```

> **Note:** The application consumes an external REST API. Make sure the backend is running at `localhost:3001` (iOS) or `YOUR_IP:3001` (Android). Update the address in `src/shared/api/dt-money.ts` to match your environment.

## Project Structure

```
dt-money-app/
├── src/
│   ├── assets/                     # Images and icons
│   ├── components/                 # Reusable components
│   │   ├── AuthHeader/
│   │   ├── Button/
│   │   ├── DismissKeyboard/
│   │   ├── ErrorMessage/
│   │   ├── Header/
│   │   ├── Input/
│   │   ├── NewTransaction/
│   │   ├── SelectCategoryModal/
│   │   ├── SelectType/
│   │   └── Snackbar/
│   ├── context/                    # Global state management
│   │   ├── auth.context.tsx
│   │   ├── bottomsheet.context.tsx
│   │   ├── snackbar.context.tsx
│   │   └── transactions.context.tsx
│   ├── routes/                     # Navigation setup
│   │   ├── PrivateRoutes/
│   │   ├── PublicRoutes/
│   │   └── index.tsx
│   ├── screens/                    # Application screens
│   │   ├── Home/                   # Transaction list and filters
│   │   ├── Loading/
│   │   ├── Login/
│   │   └── Register/
│   ├── shared/
│   │   ├── api/                    # Axios configuration
│   │   ├── enums/                  # Enumerations (transaction types)
│   │   ├── helpers/                # Helper classes and functions
│   │   ├── hooks/                  # Custom hooks
│   │   ├── interfaces/             # TypeScript typings
│   │   ├── services/               # API communication services
│   │   └── utils/                  # Utility functions
│   └── styles/
│       └── global.css              # Global Tailwind styles
├── App.tsx                         # Root component
├── index.ts                        # Entry point
├── app.json                        # Expo configuration
├── tailwind.config.js              # Tailwind configuration
├── tsconfig.json                   # TypeScript configuration
└── babel.config.js                 # Babel configuration
```

## Libraries Used

### Navigation
| Library | Version | Description |
|---------|---------|-------------|
| @react-navigation/native | ^7.2.2 | Screen navigation |
| @react-navigation/stack | ^7.8.10 | Stack navigation |
| react-native-screens | ~4.16.0 | Optimized native screens |
| react-native-safe-area-context | ~5.6.0 | Safe area management |

### Interface and Components
| Library | Version | Description |
|---------|---------|-------------|
| nativewind | ^4.2.3 | Tailwind CSS for React Native |
| tailwindcss | ^3.4.19 | Utility-first styling framework |
| @expo/vector-icons | ^15.0.3 | Icon library |
| @gorhom/bottom-sheet | ^5.2.10 | Bottom sheet component |
| react-native-reanimated | ~4.1.1 | Performant animations |
| react-native-gesture-handler | ~2.28.0 | Touch gestures and interactions |
| react-native-currency-input | ^1.1.1 | Formatted input for currency values |
| react-native-edge-to-edge | ^1.8.1 | Edge-to-edge layout |
| expo-status-bar | ~3.0.9 | Status bar management |
| expo-checkbox | ~5.0.8 | Checkbox component |

### Forms and Validation
| Library | Version | Description |
|---------|---------|-------------|
| react-hook-form | ^7.72.1 | Form management |
| @hookform/resolvers | ^5.2.2 | Validation integrations |
| yup | ^1.7.1 | Validation schema |

### Dates
| Library | Version | Description |
|---------|---------|-------------|
| date-fns | ^4.1.0 | Date manipulation and formatting |
| @react-native-community/datetimepicker | ^9.1.0 | Native date/time picker |
| react-native-modal-datetime-picker | ^18.0.0 | Modal date picker |

### Communication and Persistence
| Library | Version | Description |
|---------|---------|-------------|
| axios | ^1.15.1 | HTTP client |
| qs | ^6.15.1 | Query string serialization |
| @react-native-async-storage/async-storage | 2.2.0 | Local data storage |

### Development Dependencies
| Library | Version | Description |
|---------|---------|-------------|
| @types/react | ~19.1.0 | TypeScript types for React |
| typescript | ~5.9.2 | TypeScript compiler |
| babel-plugin-module-resolver | ^5.0.3 | Import alias resolution |

## Features

- **Authentication**: Sign up and login with form validation and session persistence via AsyncStorage
- **Protected routes**: Separation between public (Login/Register) and private (Home) routes
- **Create Transactions**: Record revenues or expenses with description, amount, and category
- **Edit Transactions**: Update existing transaction data via swipe on the list
- **Remove Transactions**: Delete transactions with modal confirmation
- **Filter Transactions**: Filter by date range, category, and type (revenue/expense)
- **Financial Summary**: View consolidated total, revenues, and expenses in the header
- **Pagination**: Progressive loading of the transaction list
- **Notifications**: Visual feedback via Snackbar for user actions

## Architecture

State management is handled via **Context API** with four main contexts:

- **AuthContext**: User authentication, JWT token, and session persistence
- **TransactionContext**: Transaction list, categories, active filters, and pagination
- **BottomSheetContext**: Controls the visibility of the creation/editing bottom sheet
- **SnackbarContext**: Displays feedback messages to the user

---

Developed based on a [Rocketseat](https://www.rocketseat.com.br/) project

## Environment
* [Android Studio](https://developer.android.com/studio/install)
* [Github](https://github.com/)
* [Visual Studio Code](https://code.visualstudio.com/)

## Author

* **Enzo Felix** - *Mobile Developer* - [@enzofelyx](https://github.com/EnzoFelyx)
* Email: enzofelyx@gmail.com
* [Linkedin](https://www.linkedin.com/in/enzofelyx/)
