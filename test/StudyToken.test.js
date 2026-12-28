const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("StudyToken", function () {
  let token, owner, alice, bob;

  beforeEach(async function () {
    [owner, alice, bob] = await ethers.getSigners();
    token = await ethers.deployContract("StudyToken");
  });

  const fails = (tx, error) => expect(tx).to.be.revertedWithCustomError(token, error);

  it("mints the fixed supply to the deployer", async function () {
    const supply = ethers.parseEther("1000000");
    expect(await token.totalSupply()).to.equal(supply);
    expect(await token.balanceOf(owner.address)).to.equal(supply);
  });

  it("transfers tokens", async function () {
    await expect(token.transfer(alice.address, 100))
      .to.changeTokenBalances(token, [owner, alice], [-100, 100]);
  });

  it("fails to transfer more than the balance", async function () {
    await fails(token.connect(alice).transfer(bob.address, 1), "ERC20InsufficientBalance");
  });

  it("fails to transfer to the zero address", async function () {
    await fails(token.transfer(ethers.ZeroAddress, 1), "ERC20InvalidReceiver");
  });

  it("approves and uses an allowance", async function () {
    await token.approve(alice.address, 100);
    expect(await token.allowance(owner.address, alice.address)).to.equal(100);

    await token.connect(alice).transferFrom(owner.address, bob.address, 60);
    expect(await token.balanceOf(bob.address)).to.equal(60);
    expect(await token.allowance(owner.address, alice.address)).to.equal(40);
  });

  it("fails to spend more than the allowance", async function () {
    await token.approve(alice.address, 10);
    await fails(
      token.connect(alice).transferFrom(owner.address, bob.address, 11),
      "ERC20InsufficientAllowance"
    );
  });

  it("stops transfers while paused and allows them after", async function () {
    await token.approve(alice.address, 10);
    await token.pause();
    await fails(token.transfer(alice.address, 1), "EnforcedPause");
    await fails(token.connect(alice).transferFrom(owner.address, bob.address, 1), "EnforcedPause");

    await token.unpause();
    await token.transfer(alice.address, 1);
    expect(await token.balanceOf(alice.address)).to.equal(1);
  });

  it("lets only the owner pause and unpause", async function () {
    await fails(token.connect(alice).pause(), "OwnableUnauthorizedAccount");
    await token.pause();
    await fails(token.connect(alice).unpause(), "OwnableUnauthorizedAccount");
  });
});
