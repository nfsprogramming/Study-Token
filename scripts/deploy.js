const { ethers, network } = require("hardhat");

async function main() {
  // Safety check: this learning token must stay on the local network
  if (network.name !== "hardhat" && network.name !== "localhost") {
    throw new Error("Deploy only to a local network");
  }

  const [deployer] = await ethers.getSigners();
  const token = await ethers.deployContract("StudyToken");
  await token.waitForDeployment();

  console.log("StudyToken deployed at:", await token.getAddress());
  console.log("Deployer:", deployer.address);
  console.log("Balance:", ethers.formatEther(await token.balanceOf(deployer.address)), "STUDY");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
