require("@nomicfoundation/hardhat-toolbox");
require("@chainlink/env-enc").config();
//require("./tasks/deploy-fundme");
//require("./task/interact-fundme")
require("./tasks")


const SEPOLIA_URL =  process.env.SEPOLIA_URL
const PRIVATE_KEY =  process.env.PRIVATE_KEY
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY
const PRIVATE_KEY_1 = process.env.PRIVATE_KEY_1

console.log("加载的环境变量：");
console.log("SEPOLIA_URL是否存在：", !!process.env.SEPOLIA_URL); // 应显示true
console.log("PRIVATE_KEY是否存在：", !!process.env.PRIVATE_KEY); // 应显示true
console.log("ETHERSCAN_API_KEY是否存在：", !!process.env.ETHERSCAN_API_KEY); // 应显示true

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {

  //默认的网络就是hardhat本地网络，可写可不写 defaultNetwork: "hardhat"

  solidity: "0.8.28",
  networks: {
    sepolia: {
      /**Alchemy Infura QuickNode*/
      url: SEPOLIA_URL,
      accounts: [PRIVATE_KEY, PRIVATE_KEY_1],
      chainId: 11155111
    }
  },
  etherscan: {
    apiKey: ETHERSCAN_API_KEY
  }
  
};
