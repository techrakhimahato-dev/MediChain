// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "forge-std/console2.sol";
import "../src/MediChain.sol";

contract DeployMediChain is Script {
    function run() external returns (MediChain) {

        vm.startBroadcast();

        MediChain mediChain = new MediChain();

        vm.stopBroadcast();

        console2.log("======================================");
        console2.log(" MediChain Successfully Deployed!");
        console2.log("======================================");
        console2.log("Contract Address:");
        console2.log(address(mediChain));
        console2.log("======================================");

        return mediChain;
    }
}