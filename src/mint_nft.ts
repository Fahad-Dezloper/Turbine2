import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import {
  create,
  mplCore,
  ruleSet,
} from "@metaplex-foundation/mpl-core";
import {
  generateSigner,
  keypairIdentity,
  percentAmount,
} from "@metaplex-foundation/umi";
import * as fs from "fs";

async function main() {
  const umi = createUmi("https://api.devnet.solana.com");

  const secretKey = Uint8Array.from(JSON.parse(fs.readFileSync("./wallet.json", "utf-8")));
  const keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
  umi.use(keypairIdentity(keypair));
  umi.use(mplCore());

  console.log(`Payer address: ${umi.identity.publicKey.toString()}`);

  const assetSigner = generateSigner(umi);

  console.log("Minting Core NFT with Royalties and Attributes plugins...");

  const result = await create(umi, {
    asset: assetSigner,
    name: "Turbin NFT",
    uri: "https://example.com/nft.json",
    plugins: [
      {
        type: "Royalties",
        basisPoints: 500,
        creators: [{ address: umi.identity.publicKey, percentage: 100 }],
        ruleSet: ruleSet("None"),
      },
      {
        type: "Attributes",
        attributeList: [
          { key: "Type", value: "Core" },
          { key: "Rarity", value: "Legendary" },
          { key: "Power", value: "100" },
        ],
      },
    ],
  }).sendAndConfirm(umi);

  console.log(`NFT Minted successfully!`);
  console.log(`Asset Address: ${assetSigner.publicKey.toString()}`);
  console.log(`Transaction Signature: ${result.signature.toString()}`);
}

main().catch((err) => {
  console.error(err);
});
