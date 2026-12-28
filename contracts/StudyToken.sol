// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Pausable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @notice A token for learning only. It has no value and is not for sale.
contract StudyToken is ERC20, ERC20Pausable, Ownable {
    uint256 public constant INITIAL_SUPPLY = 1_000_000;

    constructor() ERC20("Study Token", "STUDY") Ownable(msg.sender) {
        _mint(msg.sender, INITIAL_SUPPLY * 10 ** decimals());
    }

    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }

    // Both parents define _update, so Solidity asks us to override it
    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Pausable)
    {
        super._update(from, to, value);
    }
}
