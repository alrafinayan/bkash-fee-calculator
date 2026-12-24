// Rates change over time; pass your own rate per thousand to stay accurate.
function cashOutFee(amount,ratePerThousand=18.5){if(amount<0)throw new Error('invalid');return +(amount*ratePerThousand/1000).toFixed(2);}
function totalCashOut(amount,rate){return +(amount+cashOutFee(amount,rate)).toFixed(2);}
module.exports={cashOutFee,totalCashOut};
