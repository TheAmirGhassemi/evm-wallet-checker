#!/usr/bin/env node

const NETWORKS = [
  { name: "Ethereum", chainId: 1, rpc: "https://ethereum-rpc.publicnode.com" },
  { name: "Base", chainId: 8453, rpc: "https://mainnet.base.org" },
  { name: "Arbitrum One", chainId: 42161, rpc: "https://arb1.arbitrum.io/rpc" },
  { name: "Optimism", chainId: 10, rpc: "https://mainnet.optimism.io" },
  { name: "Ink Chain", chainId: 57073, rpc: "https://rpc-gel.inkonchain.com" },
];

const ADDRESS_RE = /^0x[a-fA-F0-9]{40}$/;

async function rpcCall(url, method, params) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.error) throw new Error(data.error.message || "RPC error");
    return data.result;
  } finally {
    clearTimeout(timeout);
  }
}

function formatEth(hexWei) {
  const wei = BigInt(hexWei);
  const whole = wei / 10n ** 18n;
  const frac = (wei % 10n ** 18n).toString().padStart(18, "0").slice(0, 6);
  return `${whole}.${frac}`;
}

async function inspectNetwork(net, address) {
  try {
    const [balHex, nonceHex, codeHex] = await Promise.all([
      rpcCall(net.rpc, "eth_getBalance", [address, "latest"]),
      rpcCall(net.rpc, "eth_getTransactionCount", [address, "latest"]),
      rpcCall(net.rpc, "eth_getCode", [address, "latest"]),
    ]);
    return {
      network: net.name,
      balance: formatEth(balHex),
      nonce: parseInt(nonceHex, 16).toString(),
      type: codeHex && codeHex !== "0x" ? "Contract" : "EOA",
    };
  } catch (err) {
    return {
      network: net.name,
      balance: "error",
      nonce: "-",
      type: err.message,
    };
  }
}

async function main() {
  const address = process.argv[2];
  if (!address || !ADDRESS_RE.test(address)) {
    console.error("Usage: node check.mjs <0x-evm-address>");
    process.exit(1);
  }

  console.log(`\nInspecting ${address}\n`);
  console.log(
    "Network".padEnd(18) +
      "Balance (ETH)".padEnd(16) +
      "Nonce".padEnd(10) +
      "Type"
  );
  console.log("-".repeat(60));

  const results = await Promise.all(
    NETWORKS.map((net) => inspectNetwork(net, address))
  );

  for (const r of results) {
    console.log(
      r.network.padEnd(18) +
        r.balance.padEnd(16) +
        r.nonce.padEnd(10) +
        r.type
    );
  }
  console.log("");
}

main();
