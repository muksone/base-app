# Base App

A minimal Base dapp built with **Vite + React + wagmi v2**.

## Features
- 🔗 Connect wallet (injected / WalletConnect)
- 🔵 Base Mainnet & Base Sepolia support
- 💰 Display ETH balance
- 🔄 Switch network prompt
- 🌉 Quick links: Bridge, Explorer, Docs

## Stack
- [Vite](https://vitejs.dev) — build tool
- [React 18](https://react.dev) — UI
- [wagmi v2](https://wagmi.sh) — EVM hooks
- [viem](https://viem.sh) — low-level Ethereum client
- [TanStack Query v5](https://tanstack.com/query) — async state

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 and connect your wallet.

## WalletConnect

Replace `YOUR_WALLETCONNECT_PROJECT_ID` in `src/wagmi.js` with your project ID from [WalletConnect Cloud](https://cloud.walletconnect.com).
