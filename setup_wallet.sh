#!/bin/bash
if [ ! -f wallet.json ]; then
  solana-keygen new --no-passphrase -o wallet.json
fi
solana config set --url devnet
solana airdrop 2 -k wallet.json
