import {
  createMint,
  getOrCreateAssociatedTokenAccount,
  mintTo,
  TOKEN_PROGRAM_ID,
} from "@solana/spl-token";
import {
  Connection,
  Keypair,
  clusterApiUrl,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";
import * as fs from "fs";

async function main() {
  const connection = new Connection(clusterApiUrl("devnet"), "confirmed");

  const secretKey = Uint8Array.from(JSON.parse(fs.readFileSync("./wallet.json", "utf-8")));
  const payer = Keypair.fromSecretKey(secretKey);

  console.log(`Payer address: ${payer.publicKey.toBase58()}`);

  console.log("Creating new token mint...");
  const mint = await createMint(
    connection,
    payer,
    payer.publicKey,
    payer.publicKey,
    9
  );

  console.log(`Token Mint created: ${mint.toBase58()}`);

  console.log("Getting or creating associated token account...");
  const tokenAccount = await getOrCreateAssociatedTokenAccount(
    connection,
    payer,
    mint,
    payer.publicKey
  );

  console.log(`Token Account: ${tokenAccount.address.toBase58()}`);

  console.log("Minting 1000 tokens...");
  await mintTo(
    connection,
    payer,
    mint,
    tokenAccount.address,
    payer.publicKey,
    1000000000000
  );

  console.log("Minting successful!");
}

main().catch((err) => {
  console.error(err);
});
