const router=require('express').Router();
const { addExpense,  deleteExpense, getExpenses } = require('../controlles/Expense');
const { addIncome, getIncomes, deleteIncomes } = require('../controlles/Income');
const { requireSignIn } = require('../middlewares/authMiddleware');


router.post('/add-income',requireSignIn, addIncome);
router.get('/get-income',requireSignIn, getIncomes);
router.delete('/delete-income/:id', requireSignIn,deleteIncomes);


router.post('/add-expense',requireSignIn, addExpense);
router.get('/get-expense',requireSignIn,getExpenses);
router.delete('/delete-expense/:id',requireSignIn,deleteExpense);




module.exports=router;