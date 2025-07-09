
const IncomeSchema=require("../models/IncomeModel");

exports.addIncome = async (req, res) => {
    const { title, amount,category,description, date,userid } = req.body;
    
    const income =IncomeSchema({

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
        return res.status(400).json({ message: "Amount must be a positive number." });
    }
        await income.save();
     res.status(200).json({message:"income Added Successfully"});

} catch (error) {
    console.error("Server error:", error);

    res.status(500).json({message:"Server Error"});

}


}



exports.getIncomes=async (req,res)=>{
try {
    const incomes= await IncomeSchema.find({ userid: req.query.userid }).sort({createdAt:-1});
    res.status(200).json({message:incomes})
} catch (error) {
    res.status(500).json({message:"Income not found"});
}
}




exports.deleteIncomes=async (req,res)=>{
    const {id}=req.params;
    await IncomeSchema.findByIdAndDelete(id)
    .then((income)=>{
res.status(200).json({message:"Income deleted successfully"});
    })
    .catch((err)=>{
        return res.status(500).json({message:"Income not found",err});
    })

}