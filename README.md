# MediChain — Blockchain Medicine Authenticity Tracker

A decentralized application (DApp) built on Ethereum that enables pharmacies and hospitals to register medicine batches on-chain, allowing patients and inspectors to verify authenticity, expiry status, and recall information by scanning QR codes.

## Table of Contents

- [Project Overview](#project-overview)
- [Live Demo](#live-demo)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Smart Contract Functions](#smart-contract-functions)
- [QR Code Verification Flow](#qr-code-verification-flow)
- [Local Setup](#local-setup)
- [Testing](#testing)
- [Deployment](#deployment)
- [Group Members](#group-members)

## Project Overview

MediChain is a blockchain-based medicine authenticity tracker built on Ethereum. The platform leverages smart contracts and decentralized storage to create an immutable record of medicine batches, enabling stakeholders to verify product authenticity, check expiry dates, and identify recalled batches.

The system addresses counterfeiting, supply chain fraud, and product safety concerns by providing transparent, tamper-proof verification accessible via QR code scanning.

**Core Capabilities:**

- Pharmacies and hospitals register medicine batches on-chain with batch number, manufacturer, name, and expiry date
- Patients and inspectors instantly verify medicine authenticity by scanning QR codes
- All records are immutable — no one can modify, delete, or tamper with registered data
- Real-time recall tracking enables rapid response to dangerous batches
- Read-only verification requires no wallet (uses Alchemy RPC)
- Full ownership and access control via Ethereum addresses

## Live Demo

**Frontend:** [https://lively-beijinho-818e81.netlify.app](https://lively-beijinho-818e81.netlify.app)

**Smart Contract (Sepolia Testnet)**
- Address: `0x2F61DCfFD26f6a37153c2C6b95B09E907D85a717`
- Etherscan: [View on Sepolia Etherscan](https://sepolia.etherscan.io/address/0x2F61DCfFD26f6a37153c2C6b95B09E907D85a717)

## Key Features

| Feature | Description |
|---------|-------------|
| **On-Chain Registration** | Pharmacies register medicine batches directly to Ethereum blockchain with name, manufacturer, batch number, and expiry date |
| **QR Code Verification** | Patients scan QR codes on medicine packaging to instantly verify authenticity and safety status |
| **Authenticity Check** | Verify if a medicine batch exists on-chain and has not been recalled |
| **Expiry Tracking** | Automatically detect and flag expired medicines at point of verification |
| **Batch Recall System** | Hospital/pharmacy owners can mark batches as recalled if safety issues are discovered |
| **Immutable Records** | All data stored on Ethereum blockchain — no tampering, deletion, or modification possible |
| **Gasless Verification** | Read-only verification through Alchemy RPC requires no wallet or gas fees |
| **MetaMask Integration** | Seamless Web3 wallet connection for batch registration and recall operations |
| **Batch Counter** | Track total number of registered batches on the network |

## Tech Stack

**Smart Contract**

- Solidity ^0.8.19 (smart contract language)
- Hardhat v2.28.6 (development framework)
- Chai + Mocha (unit testing)

**Frontend**

- HTML5 + CSS3 (structure and styling)
- Vanilla JavaScript (ES6+)
- Ethers.js v6 (blockchain interaction via CDN)
- MetaMask (Web3 wallet)

**Blockchain & Infrastructure**

- Ethereum Sepolia (testnet)
- Alchemy (RPC provider)
- Netlify (frontend hosting)

## Folder Structure

```
medicine-tracker/
├── contracts/
│   └── MedicineTracker.sol      # Smart contract (Solidity ^0.8.19)
│
├── scripts/
│   └── deploy.js                # Deployment script (auto-patches frontend with contract address)
│
├── test/
│   └── medicine.test.js         # Unit tests (Chai + Mocha, 4 tests)
│
├── frontend/
│   └── index.html               # Complete DApp frontend (single-file HTML/CSS/JS)
│
├── hardhat.config.js            # Hardhat configuration + Sepolia network setup
├── package.json                 # Project metadata + dependencies
├── .env                         # Environment variables (not committed)
└── README.md
```

## Smart Contract Functions

| Function | Access | Description |
|----------|--------|-------------|
| `addMedicine(name, manufacturer, batchNumber, expiryDate)` | Public | Register a new medicine batch on-chain |
| `getMedicine(batchNumber)` | Public View | Retrieve full batch details (name, manufacturer, timestamp) |
| `isAuthentic(batchNumber)` | Public View | Check if batch exists and is not recalled |
| `isExpired(batchNumber)` | Public View | Check if batch has passed its expiry date |
| `recallBatch(batchNumber)` | Owner Only | Mark a batch as recalled/dangerous |
| `getTotalBatches()` | Public View | Get total number of registered batches |

## QR Code Verification Flow

```
Pharmacy registers medicine batch
         │
         ▼
QR code generated automatically
         │
QR encodes: https://lively-beijinho-818e81.netlify.app?batch=BATCH-NUMBER
         │
         ▼
Patient scans QR code
         │
         ▼
DApp opens, reads batch parameter from URL
         │
         ▼
Frontend queries Ethereum via Alchemy RPC (read-only)
         │
      ┌──┴──┐
      ▼     ▼
   Valid?  Expired?
      │     │
      ▼     ▼
   Display: Authentic / Expired / Recalled status
      │
      ▼
Patient/Inspector sees verification result
(No MetaMask required for read-only verification)
```

## Local Setup

### 1. Clone and install dependencies

```bash
git clone https://github.com/your-username/medicine-tracker.git
cd medicine-tracker
npm install
```

### 2. Create environment file

Create a `.env` file in the project root:

```
SEPOLIA_RPC_URL=your_alchemy_sepolia_url
PRIVATE_KEY=your_wallet_private_key
```

Get a free Alchemy API key at [alchemy.com](https://www.alchemy.com) and replace `your_alchemy_sepolia_url` with your Sepolia RPC endpoint.

### 3. Compile the smart contract

```bash
npx hardhat compile
```

Output: Contract artifacts in `artifacts/contracts/`.

### 4. Run unit tests

```bash
npx hardhat test
```

Expected output:

```
4 tests passing in ~X.XXXs
✅ Add medicine, check isAuthentic()
✅ Check isExpired() on future date
✅ Recall batch, check isAuthentic()
✅ Register duplicate batch number
```

### 5. Deploy to Sepolia testnet

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

The deploy script automatically:
- Deploys `MedicineTracker.sol` to Sepolia
- Captures the contract address
- Patches `frontend/index.html` with the deployed address
- Outputs the address to console

**Example output:**

```
MedicineTracker deployed to: 0x2F61DCfFD26f6a37153c2C6b95B09E907D85a717
Frontend updated with contract address.
```

### 6. Run frontend locally

```bash
cd frontend
python -m http.server 3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Important:** MetaMask must be configured to the Sepolia network before registering batches.

## Testing

The project includes unit tests for all smart contract functions:

| # | Test | Status |
|---|------|--------|
| 1 | Add medicine, check `isAuthentic()` | ✅ PASS |
| 2 | Check `isExpired()` on future date | ✅ PASS |
| 3 | Recall batch, check `isAuthentic()` | ✅ PASS |
| 4 | Register duplicate batch number | ✅ PASS |

Run tests:

```bash
npx hardhat test
```

## Deployment

**Live Deployment Chain:**

1. **Local Testing** — Run tests on Hardhat local network
2. **Sepolia Testnet** — Deploy to public testnet for integration testing
3. **Mainnet (Optional)** — Deploy to Ethereum mainnet for production use

**Current Status:**
- ✅ Deployed to Sepolia (testnet)
- ✅ Frontend hosted on Netlify
- ✅ All functions tested and verified

## Frontend Features

The single-file `frontend/index.html` includes:

- **Registration Form** — Input fields for batch details (name, manufacturer, batch number, expiry date)
- **Verification Page** — Display batch details, authenticity status, expiry status, recall status
- **QR Code Scanner** — Automatically parses `?batch=BATCH_NUMBER` URL parameter
- **MetaMask Integration** — Connect wallet, sign transactions for batch registration
- **Read-Only Verification** — Check batch status without wallet (uses Alchemy RPC)
- **Real-Time Status Display** — Shows "Authentic ✅", "Expired ⚠️", "Recalled 🚨"

## Group Members

- **Umar Inam Asghar**
- **Zaid Ahmad**
- **Moaaz Nadeem**

**FAST-NUCES — Blockchain and CryptoCurrency Semester Project**
