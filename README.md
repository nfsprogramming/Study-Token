# Study Token, an ERC-20 for learning (Task 4)

A token I built to learn the ERC-20 standard. **It has no value. It is not sold, listed or promoted, and it is only deployed locally.**

## Run it
You need Node.js 18, 20 or 22.
```
npm install
npx hardhat test
npx hardhat run scripts/deploy.js
```

## What it does
It mints 1,000,000 STUDY to the deployer once. There is no mint function afterwards, so the supply is fixed. I added OpenZeppelin's pause feature, which lets the owner freeze all transfers.

## ERC-20 functions
| Function | What it does |
|---|---|
| `name`, `symbol`, `decimals` | Basic details. With 18 decimals, 1 token is stored as 10^18 units |
| `totalSupply` | How many tokens exist |
| `balanceOf(account)` | How many tokens an account holds |
| `transfer(to, amount)` | Send your own tokens |
| `approve(spender, amount)` | Let another address spend up to this amount |
| `allowance(owner, spender)` | How much the spender can still use |
| `transferFrom(from, to, amount)` | The approved spender moves the owner's tokens |

## Why approve and transferFrom exist
A contract is not automatically told when someone sends it tokens with `transfer`. So for things like exchanges or subscriptions, the user first calls `approve`, then the contract calls `transferFrom` and records what it received in the same transaction. It is like giving someone a spending limit instead of your whole wallet.

One catch: if you change a non-zero allowance, the spender could use the old amount just before your change and then the new one too. Setting it to 0 first and checking what was spent reduces the risk.
