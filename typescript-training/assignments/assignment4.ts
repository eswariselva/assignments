/*
* This program is to demonstrate the use of loop statement using banking transactions data
*/

//Storing all transactions in an array
let transactionsList :(number)[] = [50000,-2000,3000,-15000,-200,-300,4000,-3000];
let count:number=0;
let sum:number=0;
let creditTransactions:number=0;
let debitTransactions:number=0;
let suspiciousTransactionCount:number=0;

//Total number of credit and debit transactions completed
for(let i=0;i<transactionsList.length;i++)
{
   console.log(transactionsList[i]);
   count++;
   }
console.log("*************************************");
console.log(`Total number of credit and debit transactions completed:${count}`);

//Total amount credited in the bank account
for(let credit of transactionsList)
{
    if(credit>0)
    {
      creditTransactions = sum+credit;
    }
    sum=creditTransactions;
    
}
console.log("*************************************");
console.log(`Total Credit Transactions completed:${creditTransactions}`);

//Total amount debited from the bank account
for(let debit of transactionsList ){
    if(debit<0)
    {
      debitTransactions = sum+debit;
    }
    sum=debitTransactions;
}
console.log("*************************************");
console.log(`Total Debit Transactions completed:${debitTransactions}`);

//Total Amount remaining in the account
let totalAmount:number=creditTransactions+debitTransactions;
console.log("*************************************");
console.log(`Total Amount remaining in the account:${totalAmount}`);
console.log("*************************************");

//Suspicious credit or debit transaction alert
for(let suspiciousTransaction of transactionsList){
    if(suspiciousTransaction>10000 || suspiciousTransaction <-10000)
    {
        console.log(`Alert!!! Suspicious Transaction:${suspiciousTransaction}`);
        suspiciousTransactionCount++;
    }
}
console.log("*************************************");
console.log(`Suspicious credit/debit transaction count:${suspiciousTransactionCount}`);

