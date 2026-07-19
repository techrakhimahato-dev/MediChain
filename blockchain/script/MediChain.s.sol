// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../src/MediChain.sol";

contract DeployMediChain is Script {
    function run() external {
        vm.startBroadcast();

        new MediChain();

        vm.stopBroadcast();
    }
}