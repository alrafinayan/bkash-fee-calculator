const {cashOutFee,totalCashOut}=require('../src');const a=require('node:assert');const t=require('node:test');
t('fee',()=>{a.strictEqual(cashOutFee(1000),18.5);a.strictEqual(totalCashOut(1000),1018.5);a.strictEqual(cashOutFee(1000,14.9),14.9);});
