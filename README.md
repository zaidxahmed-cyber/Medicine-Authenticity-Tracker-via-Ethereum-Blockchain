# MediChain — Blockchain Medicine Authenticity Tracker

A decentralized application (DApp) built on Ethereum that allows pharmacies and hospitals to register medicine batches on-chain, and enables patients or inspectors to verify authenticity by scanning a QR code.

## Live Demo

**Frontend:** https://lively-beijinho-818e81.netlify.app  
**Smart Contract (Sepolia):** `0x2F61DCfFD26f6a37153c2C6b95B09E907D85a717`  
**Etherscan:** https://sepolia.etherscan.io/address/0x2F61DCfFD26f6a37153c2C6b95B09E907D85a717

---

## What It Does

- **Pharmacies/hospitals** register medicine batches (name, manufacturer, batch number, expiry date) on the Ethereum blockchain
- **Patients/inspectors** scan a QR code on the medicine packaging to instantly verify:
  - Is it authentic? (registered on blockchain)
  - Is it expired?
  - Has it been recalled?
- All data is immutable — no one can tamper with or delete records

---

## Tech Stack

| Layer | Technology |
|---|---|
| Smart Contract | Solidity ^0.8.19 |
| Dev Framework | Hardhat v2.28.6 |
| Testing | Chai + Mocha |
| Frontend | HTML + CSS + JavaScript (single file) |
| Blockchain Library | Ethers.js v6 (CDN) |
| Wallet | MetaMask |
| Testnet | Ethereum Sepolia |
| RPC Provider | Alchemy |
| Hosting | Netlify |

---

## Project Structure

```
medicine-tracker/
├── contracts/
│   └── MedicineTracker.sol      # Smart contract
├── scripts/
│   └── deploy.js                # Deployment script (auto-patches frontend)
├── test/
│   └── medicine.test.js         # Unit tests (4 tests)
├── frontend/
│   └── index.html               # Complete DApp frontend
├── hardhat.config.js            # Hardhat + Sepolia config
├── package.json
└── .env                         # Not committed — see setup below
```

---

## Smart Contract Functions

| Function | Access | Description |
|---|---|---|
| `addMedicine()` | Public | Register a new medicine batch on-chain |
| `getMedicine()` | Public View | Get full details of a batch |
| `isAuthentic()` | Public View | Returns true if exists and not recalled |
| `isExpired()` | Public View | Returns true if past expiry date |
| `recallBatch()` | Owner Only | Mark a batch as recalled/dangerous |
| `getTotalBatches()` | Public View | Total number of registered batches |

---

## Local Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Create `.env` file
```
SEPOLIA_RPC_URL=your_alchemy_sepolia_url
PRIVATE_KEY=your_wallet_private_key
```

### 3. Compile
```bash
npx hardhat compile
```

### 4. Run tests
```bash
npx hardhat test
```

### 5. Deploy to Sepolia
```bash
npx hardhat run scripts/deploy.js --network sepolia
```
The deploy script automatically updates the contract address in `frontend/index.html`.

### 6. Run frontend locally
```bash
cd frontend
python -m http.server 3000
```
Open `http://localhost:3000` — MetaMask must be on Sepolia network.

---

## QR Code Flow

1. Pharmacy registers a medicine batch → QR code is generated automatically
2. QR code encodes a verification URL: `https://lively-beijinho-818e81.netlify.app?batch=BATCH-NUMBER`
3. Patient scans QR code → DApp opens, auto-verifies the batch from blockchain
4. No MetaMask required for verification (read-only via Alchemy RPC)

---

## Test Results

| # | Test | Result |
|---|---|---|
| 1 | Add medicine, check isAuthentic() | ✅ PASS |
| 2 | Check isExpired() on future date | ✅ PASS |
| 3 | Recall batch, check isAuthentic() | ✅ PASS |
| 4 | Register duplicate batch number | ✅ PASS |

---

## Group Members

- Umar Inam Asghar
- Zaid Ahmad
- Moaaz Nadeem

FAST-NUCES — Blockchain Technology — Semester Project
