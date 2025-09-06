
const { task } = require("hardhat/config");

task("interact-fundme", "deploy and verify fundme contract").addParam("addr","fundme contract address")
.setAction(async (taskArgs, hre) => {

    const fundMeFactory = await ethers.getContractFactory("FundMe");
    const fundme = fundMeFactory.attach(taskArgs.addr);

    //init 2 accounts
    const [firstAccount, secondAccount] = await ethers.getSigners();
    // fund constract with first account
    const fundTx = await fundMe.fund({ value: ethers.parseEther("0.5") });
    await fundTx.wait();

    // check balance of contract
    const balanceOfContract = await ethers.provider.getBalance(fundMe.target);
    console.log('Balance of the contract is ${balanceOfContract}$');

    // fund contract with second account
    const fundWithSecondAccount = await fundMe.connect(secondAccount).fund({ value: ethers.parseEther("0.5") });
    await fundWithSecondAccount.wait();

    // check balance of contract
    const balanceOfContractAfterSecondFund = await ethers.provider.getBalance(fundMe.target);
    console.log(`Balance of the contract is ${balanceOfContractAfterSecondFund}$`);

    // check mapping funders
    const firstAccountbalanceInFundMe = await fundMe.fundersToAmount(firstAccount.address);
    const secondAccountbalanceInFundMe = await fundMe.fundersToAmount(secondAccount.address);
    console.log(`Balance of first account ${firstAccount.address}$ is ${firstAccountbalanceInFundMe}$`);
    console.log(`Balance of first account ${secondAccount.address}$ is ${secondAccountbalanceInFundMe}$`);

});

module.exports = {};