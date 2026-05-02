const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("Deploying MedicineTracker...");

  const MedicineTracker = await hre.ethers.getContractFactory("MedicineTracker");
  const tracker = await MedicineTracker.deploy();
  await tracker.waitForDeployment();

  const address = await tracker.getAddress();
  console.log("MedicineTracker deployed to:", address);

  // Auto-patch the frontend with the new contract address
  const frontendPath = path.join(__dirname, "../frontend/index.html");
  let html = fs.readFileSync(frontendPath, "utf8");
  html = html.replace(
    /const CONTRACT_ADDRESS = "0x[0-9a-fA-F]+";/,
    `const CONTRACT_ADDRESS = "${address}";`
  );
  fs.writeFileSync(frontendPath, html);
  console.log("Frontend updated with new contract address.");
  console.log(`View on Etherscan: https://sepolia.etherscan.io/address/${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
