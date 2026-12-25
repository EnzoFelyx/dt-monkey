# DT Money

A personal finance app in React Native: record income and expenses, filter what you need, and follow your balance.

[Português](README.md) · **English**

[![CI](https://github.com/EnzoFelyx/dt-monkey/actions/workflows/ci.yml/badge.svg)](https://github.com/EnzoFelyx/dt-monkey/actions/workflows/ci.yml)
![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![NativeWind](https://img.shields.io/badge/NativeWind-38BDF8?logo=tailwindcss&logoColor=white)

| Transactions | New transaction | Filters |
|:---:|:---:|:---:|
| <img src="docs/screenshots/home.png" width="230" alt="Transaction list with the income and expense summary at the top"> | <img src="docs/screenshots/nova-transacao.png" width="230" alt="Sheet to create an income or expense transaction"> | <img src="docs/screenshots/filtros.png" width="230" alt="Filters by date, category, and type"> |

> **Status:** finished. It is a study project based on a Rocketseat project, and it needs their backend running on your machine. The interface is in Portuguese.

## What it does

- **Income and expenses:** description, amount, and category, created in a bottom sheet.
- **Summary at the top:** total, income, and expenses, which follow the filters.
- **Search and filters:** by text, date range, category, and type, all combined.
- **Swipe to edit or delete:** deleting always asks for confirmation.
- **Paginated list:** transactions load little by little, as you scroll.
- **Account:** sign-up and login, with the session kept on the device.

## Technical decisions

### Only the newest response counts

Changing filters quickly sends several searches, and the oldest one may arrive last. Each search gets a number, and the app drops any response that isn't from the latest one. A page loaded during the change is dropped too.

**The trade-off:** it is one more thing to control in the context. Without it, the list could show the result of a filter that is no longer active.

### Saving and refreshing are different errors

If the transaction was saved but the list didn't reload, the app says exactly that and closes the form.

**The trade-off:** a single error message would be simpler, but it would make people save again and duplicate the transaction.

### A chosen filter is not an applied filter

The choice in progress stays in the panel. The context only keeps the applied filters, and the search runs on confirmation.

**The trade-off:** there are two states to maintain. In return, checking three categories sends one request, not three.

### Four contexts, one job each

Account, transactions, creation sheet, and messages each have their own context, using only what React offers.

**The trade-off:** there is no state library to learn, but caching and pagination are up to the app's own code.

## Quality

- **Over 60 tests** for screens, contexts, and services. They open the app with a simulated API, so they don't need the backend.
- **CI on every PR:** types and tests.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/en/) 22.13 or higher and [Yarn](https://yarnpkg.com/)
- [Android Studio](https://developer.android.com/studio) or [Xcode](https://developer.apple.com/xcode/) (iOS on macOS only)
- Rocketseat's [project backend](https://github.com/rocketseat-education/dt-money-react-native-backend), running on port `3001`

### Installation

```bash
git clone https://github.com/EnzoFelyx/dt-monkey.git
cd dt-monkey
yarn
```

On the iOS simulator and the Android emulator, the app already finds the API on your machine. On a physical phone, copy [.env.example](.env.example) to `.env` and set the address:

```bash
EXPO_PUBLIC_API_URL=http://YOUR_IP:3001
```

### Running

```bash
yarn ios            # generates the native project and runs on iOS
yarn android        # the same, on Android
yarn start          # development server (with the app already installed)
yarn test           # tests
yarn test:coverage  # tests with coverage
yarn typecheck      # type check
```

## Stack and structure

| Technology | Role in the project |
|---|---|
| React Native, Expo, and TypeScript | App foundation |
| React Navigation | Navigation, with public and private routes |
| Axios | API calls, with the token added by an interceptor |
| React Hook Form and Yup | Forms and validation |
| Gorhom Bottom Sheet | Sheet to create and edit transactions |
| Reanimated and Gesture Handler | Card swipes |
| NativeWind | Styling with Tailwind classes |
| Jest and Testing Library | Tests |

```
src/
├── components/     # Reusable components: Button, Input, Header, Snackbar, NewTransaction…
├── context/        # Account, transactions, creation sheet, and messages
├── routes/         # Public routes (Login, Register) and private (Home)
├── screens/        # Screens: Home, Login, Register, Loading
├── shared/         # API, services, hooks, types, and the simulated API for tests
└── styles/         # Global Tailwind CSS
```

## Known limits

- The app depends on the backend running on your machine.
- The token is kept in AsyncStorage, unencrypted, and doesn't renew by itself.
- There is no APK to download.

## Next steps

These are long-term goals: this is a demo project, and this is where I would take it.

- **A time machine for your money:** simulate "what if I finance a car?" and compare your balance 1, 5, and 10 years from now.
- **Finances on autopilot:** transactions arrive from your bank through Open Finance, and AI sorts the categories.
- **Talk to your money:** ask "how much have I spent on delivery since March?" and get a warning before the month gets tight.

## Credits

Based on a [Rocketseat](https://www.rocketseat.com.br/) project. Rocketseat also maintains the API.

## License

[MIT](LICENSE) © Enzo Felix

## Author

**Enzo Felix**, software engineer focused on AI

[Portfolio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)
