# DT Money

A React Native personal finance app with JWT authentication, combined filters, and a paginated transaction list.

[Português](README.md) · **English**

![Expo](https://img.shields.io/badge/Expo-58-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![NativeWind](https://img.shields.io/badge/NativeWind-4.2-38BDF8?logo=tailwindcss&logoColor=white)
![React Navigation](https://img.shields.io/badge/React_Navigation-7-6B52AE)

## Screenshots

| Login | Transactions | New transaction | Filters |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/login.png" width="200" alt="Login screen"> | <img src="docs/screenshots/home.png" width="200" alt="Transaction list with summary"> | <img src="docs/screenshots/nova-transacao.png" width="200" alt="New transaction bottom sheet"> | <img src="docs/screenshots/filtros.png" width="200" alt="Filters by date, category and type"> |

## About the Project

An app to record income and expenses and keep track of your balance, consuming a REST API with JWT authentication.

- **Account** with sign-up, login, and a session persisted on the device
- **Transactions** as income or expense, with description, amount, and category
- **Summary** of total, income, and expenses in the header
- **Search and filters** by text, date range, category, and type
- **Edit and delete** by swiping the transaction card
- **Paginated history**, loaded as you scroll

Global state is split across four Context APIs, each with a single job: authentication, transactions and filters, the create/edit bottom sheet, and feedback messages.

## Stack

| Technology | Version | Role in the project |
|------------|---------|---------------------|
| React Native | 0.88.2 | Application foundation |
| Expo | ~58.1.3 | Platform and build |
| TypeScript | ~6.0.3 | Static typing |
| React Navigation | ^7.12.3 | Stack navigation, with public and private routes |
| NativeWind | ^4.2.3 | Utility styling with Tailwind |
| React Hook Form + Yup | ^7.72.1 / ^1.7.1 | Forms and schema validation |
| Axios | ^1.20.0 | HTTP client, with the token added by an interceptor |
| Gorhom Bottom Sheet | ^5.2.10 | Create/edit transaction form |
| Reanimated + Gesture Handler | 4.7.1 / ~3.3.0 | Card swipes and animations |
| AsyncStorage | 2.2.0 | Session persistence |
| date-fns | ^4.1.0 | Date formatting and filtering |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) 22.13 or higher
- [Yarn](https://yarnpkg.com/) or npm
- [Android Studio](https://developer.android.com/studio) or [Xcode](https://developer.apple.com/xcode/) (iOS on macOS only)

### Backend

The app consumes the challenge REST API, maintained by Rocketseat:

**[rocketseat-education/dt-money-react-native-backend](https://github.com/rocketseat-education/dt-money-react-native-backend)**

Start the backend before the app. By default the API runs on port `3001`.

### Installation

```bash
git clone https://github.com/EnzoFelyx/dt-monkey.git
cd dt-monkey
yarn
```

The API address lives in [dt-money.ts](src/shared/api/dt-money.ts). On iOS the default is `http://localhost:3001`; on Android, replace `YOUR_IP` with your machine's local IP.

### Running

```bash
yarn start     # development server
yarn android   # run on Android
yarn ios       # run on iOS (macOS only)
yarn web       # run on the web
```

### Tests

```bash
yarn typecheck      # type checking
yarn test           # tests
yarn test:coverage  # tests with coverage
```

The tests open the app against a simulated API, so they don't need the backend. Type checking and tests also run on GitHub Actions for every PR.

## Project Structure

```
src/
├── components/     # Reusable components: Button, Input, Header, Snackbar, NewTransaction…
├── context/        # Auth, transactions, bottom sheet, and snackbar contexts
├── routes/         # Public (Login, Register) and private (Home) routes
├── screens/        # Screens: Home, Login, Register, Loading
├── shared/
│   ├── api/        # Axios client and error handling
│   ├── services/   # API calls
│   ├── hooks/      # Custom hooks
│   ├── interfaces/ # Domain and HTTP typings
│   ├── enums/      # Transaction types
│   ├── helpers/    # Helper classes and functions
│   ├── testing/    # Simulated API and test data
│   └── utils/      # Utility functions
└── styles/         # Global Tailwind CSS
```

## Features

- **Authentication** with schema validation and a session persisted in AsyncStorage
- **Protected routes**, separating Login/Register from Home
- **Create transactions** as income or expense, with description, amount, and category
- **Edit transactions** by swiping the card
- **Delete transactions** with modal confirmation
- **Text search** and **filters** by date range, category, and type
- **Financial summary** with total, income, and expenses
- **Progressive pagination** of the list
- **Visual feedback** through a Snackbar on every action

## Next Steps

These are long-term goals: this is a demo project, and this is where I would take it.

- **Money time machine** — simulate "what if I finance a car?" and compare your balance 1, 5 and 10 years from now.
- **Finances on autopilot** — transactions arrive from the bank through Open Finance, and AI sorts them into categories.
- **Talk to your money** — ask "how much have I spent on delivery since March?" and get a warning before the month gets tight.

### Known gaps

- **API address from an environment variable** (`EXPO_PUBLIC_API_URL`) instead of editing code to run on Android
- **Distributable build** with EAS Build, producing an APK for direct download

## Author

**Enzo Felix** — Software engineer focused on AI

[Portfolio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)

---

Developed from a [Rocketseat](https://www.rocketseat.com.br/) project.
