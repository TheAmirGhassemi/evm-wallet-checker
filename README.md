# evm-wallet-checker

Zero-dependency Node.js (TypeScript-friendly) CLI tool to inspect any EVM address across major Layer-1 and Layer-2 networks using public JSON-RPC endpoints.

Checks:
- Native ETH balance
- Outgoing transaction count (nonce)
- Account type detection (`EOA` vs `Smart Contract`)

## Supported Networks

| Network | Chain ID | Public RPC |
| :--- | :--- | :--- |
| Ethereum Mainnet | `1` | `https://cloudflare-eth.com` |
| Base | `8453` | `https://mainnet.base.org` |
| Arbitrum One | `42161` | `https://arb1.arbitrum.io/rpc` |
| Optimism | `10` | `https://mainnet.optimism.io` |
| Ink Chain | `57073` | `https://rpc-gel.inkonchain.com` |

## Usage

Requires **Node.js 18+**. No `npm install` needed.

```bash
git clone https://github.com/TheAmirGhassemi/evm-wallet-checker.git
cd evm-wallet-checker
node check.mjs 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
```

### Example Output

```
Inspecting 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045

Network           Balance (ETH)   Nonce     Type
------------------------------------------------------------
Ethereum          1.234567        1452      EOA
Base              0.084200        48        EOA
Arbitrum One      0.112050        73        EOA
Optimism          0.031900        29        EOA
Ink Chain         0.005000        4         EOA
```

## License

MIT — [Amir Ghassemi](https://amirghassemi.ir)
