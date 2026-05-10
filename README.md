# Turbine Assignment

## Features

- **SPL Token Minting**: Create new token mints and distribute initial supply.
- **Metaplex Core NFT**: Mint next-generation NFTs using the efficient MPL Core standard.
- **Core Plugins**: Implementation of Royalties and Attributes plugins for Core NFTs.
- **Devnet Ready**: Pre-configured for Solana Devnet testing.

## Prerequisites

- Node.js (v18 or higher)
- Solana CLI
- npm or yarn

## Getting Started

### 1. Setup Wallet

Generate a local wallet and fund it with Devnet SOL:

```bash
chmod +x setup_wallet.sh
./setup_wallet.sh
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Mint SPL Token

To create a new SPL token and mint 1,000 units:

```bash
npx ts-node src/mint_spl.ts
```

### 4. Mint Core NFT

To mint a "Turbin NFT" using Metaplex Core with Royalties and Attributes:

```bash
npx ts-node src/mint_nft.ts
```

## Project Structure

- `src/mint_spl.ts`: Script for creating and minting standard SPL tokens.
- `src/mint_nft.ts`: Script for minting MPL Core NFTs with plugins.
- `setup_wallet.sh`: Helper script for environment setup.
- `wallet.json`: Local keypair (git-ignored by default for security).

## Technologies Used

- [Solana Web3.js](https://solana-labs.github.io/solana-web3.js/)
- [Metaplex Umi](https://github.com/metaplex-foundation/umi)
- [MPL Core](https://www.metaplex.com/docs/smart-contracts/core)
- [SPL Token Program](https://spl.solana.com/token)
