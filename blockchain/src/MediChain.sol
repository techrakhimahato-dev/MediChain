// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MediChain {

    struct MedicalRecord {
        string ipfsHash;
        uint256 timestamp;
    }

    mapping(address => MedicalRecord[]) private records;

    mapping(address => mapping(address => bool)) private permissions;

    event RecordUploaded(
        address indexed patient,
        string ipfsHash,
        uint256 timestamp
    );

    event AccessGranted(
        address indexed patient,
        address indexed doctor
    );

    event AccessRevoked(
        address indexed patient,
        address indexed doctor
    );

    function uploadRecord(string calldata _ipfsHash) external {

        records[msg.sender].push(
            MedicalRecord({
                ipfsHash: _ipfsHash,
                timestamp: block.timestamp
            })
        );

        emit RecordUploaded(
            msg.sender,
            _ipfsHash,
            block.timestamp
        );
    }

    function grantAccess(address doctor) external {

        permissions[msg.sender][doctor] = true;

        emit AccessGranted(msg.sender, doctor);
    }

    function revokeAccess(address doctor) external {

        permissions[msg.sender][doctor] = false;

        emit AccessRevoked(msg.sender, doctor);
    }

    function viewRecord(
        address patient,
        uint256 index
    )
        external
        view
        returns (string memory,uint256)
    {

        require(
            patient == msg.sender ||
            permissions[patient][msg.sender],
            "Access Denied"
        );

        MedicalRecord memory record = records[patient][index];

        return (
            record.ipfsHash,
            record.timestamp
        );
    }

    function getRecordCount(address patient)
        external
        view
        returns(uint256)
    {
        return records[patient].length;
    }

    function hasAccess(
        address patient,
        address doctor
    )
        external
        view
        returns(bool)
    {
        return permissions[patient][doctor];
    }
}