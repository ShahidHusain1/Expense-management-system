
const ExpenseSchema=require("../models/ExpenseModel");

exports.addExpense=async (req,res)=>{

    const {title, amount,category,description, date,userid } = req.body;
    
    const expense =ExpenseSchema({
        title,
        amount,
        category,
        description,
        date,
        userid
    })

    try {
//validation

 if(!title || !amount || !category || !description || !date || !userid){
        return res.status(400).json({message:"All Fields Required"})
    }
    if(amount<=0 || !amount==='number'){
         return res.status(400).json({message:"All Fields Required"})
    }
        await expense.save();
     res.status(200).json({message:"expense Added"});

} catch (error) {
    res.status(500).json({message:"Server Error"});

}

console.log(expense);

}

exports.getExpenses=async (req,res)=>{
try {
    const expenses= await ExpenseSchema.find({ userid: req.query.userid });
    res.status(200).json({message:expenses})
} catch (error) {
    res.status(500).json({message:"expense not found"});
}
}




exports.deleteExpense=async (req,res)=>{
    const {id}=req.params;
    await ExpenseSchema.findByIdAndDelete(id)
    .then((expense)=>{
res.status(200).json({message:"Expense deleted successfully",expense});
    })
    .catch((err)=>{
        return res.status(500).json({message:"Expense not found",err});
    })

}