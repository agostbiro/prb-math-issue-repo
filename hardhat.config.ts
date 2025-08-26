export default {
"paths": {
  "sources": "src",
  "tests": {
    "solidity": "test"
  }
},
"solidity": {
  "version": "0.8.26",
  "settings": {
    "metadata": {
      "bytecodeHash": "none"
    },
    "optimizer": {
      "enabled": true,
      "runs": 10000
    },
    "evmVersion": "shanghai"
  }
},
"test": {
  "solidity": {
    "allowInternalExpectRevert": true,
    "fuzz": {
      "runs": 256,
      "seed": "0x1234"
    }
  }
}
};

