//clouser

function bankAccount() {
  let balance = 0;
  return {
    deposite(money) {
      balance += money;
      console.log(balance);
    },
    withdraw(afterWithdraw) {
      balance -= afterWithdraw;
      console.log(balance);
    },
  };
}

let account = bankAccount();

account.deposite(500);
account.withdraw(200);
