// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import "../src/MediChain.sol";

contract MediChainTest is Test {

    MediChain medichain;

    address patient = address(1);
    address doctor = address(2);

    function setUp() public {
        medichain = new MediChain();
    }

    function testUploadRecord() public {

        vm.prank(patient);

        medichain.uploadRecord("Qm123");

        uint256 count = medichain.getRecordCount(patient);

        assertEq(count,1);
    }

    function testGrantAccess() public {

        vm.prank(patient);

        medichain.grantAccess(doctor);

        bool access = medichain.hasAccess(
            patient,
            doctor
        );

        assertTrue(access);
    }

    function testRevokeAccess() public {

        vm.startPrank(patient);

        medichain.grantAccess(doctor);

        medichain.revokeAccess(doctor);

        vm.stopPrank();

        bool access = medichain.hasAccess(
            patient,
            doctor
        );

        assertFalse(access);
    }

    function testViewRecord() public {

        vm.startPrank(patient);

        medichain.uploadRecord("QmABC");

        medichain.grantAccess(doctor);

        vm.stopPrank();

        vm.prank(doctor);

        (string memory hash,) =
            medichain.viewRecord(patient,0);

        assertEq(hash,"QmABC");
    }

    function testUnauthorizedAccess() public {

        vm.prank(patient);

        medichain.uploadRecord("QmXYZ");

        vm.expectRevert("Access Denied");

        vm.prank(address(10));

        medichain.viewRecord(patient,0);
    }

}