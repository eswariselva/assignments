/*
*This program demonstrates the use of conditional statements 
*in banking application which evaluates various parameters for approving the loan.
*/
//Customer Details
let customerName = "John Doe";
let creditScore = 720;
let income = 55000.0;
let isEmployed = true;
let debtToIncomeRatio = 35.0;

//1.Credit score evaluation
if(creditScore > 750){
    console.log(`Mr.${customerName} Your Loan is Approved!!!`);
}else if(creditScore < 750 || creditScore > 650 ){
    console.log(`Credit Score:${creditScore} value passed the evaluation criteria`);
    console.log("Additional Checks to be verified");
    console.log("********************************");
          if(income >= 50000){
            console.log(`Income:${income} value passed the evaluation criteria`);
            console.log("Employment Status to be verified");
            console.log("********************************");
                if(isEmployed){
                    console.log(`Employment status:${isEmployed} passed the evaluation criteria`);
                    console.log("Debt-to-income ratio to be verified");
                    console.log("********************************");
                      if(debtToIncomeRatio < 40.0){
                        console.log(`Debt-to-income ratio:${debtToIncomeRatio} value passed the evaluation criteria`);
                        console.log(`Mr.${customerName} Your Loan is Approved!!!`);
                        console.log("Credit Score checks are passed");
                        console.log("Income checks are passed");
                        console.log("Employment Status checks are passed");
                        console.log("Debt-to-income ratio checks are passed");
                        console.log("********************************");
                        } else {
                        console.log("Loan Denied");
                        console.log("Debt-to-income ratio checks are failed");
                        console.log("********************************");
                          }
                } else {
                        console.log(`Sorry! Mr.${customerName} Your Loan is Denied`);
                        console.log("Employment Status checks are failed");
                        console.log("********************************");
                    }
          } else {
                console.log(`Sorry! Mr.${customerName} Your Loan is Denied`);
                console.log("Income checks are failed");
                console.log("********************************");
                }        
    } else if(creditScore < 650) {
        console.log(`Sorry! Mr.${customerName} Your Loan is Denied`);
         console.log("Credit score checks failed");
         console.log("********************************");
} else {
    console.log("Loan application is rejected");
    console.log("********************************");
}

                

