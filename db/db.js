const mongoose = require('mongoose');

const db= async()=>{
    try {
       await mongoose.connect(process.env.MONGO_URL);      
       console.log("DB connectin successfully")  ;

    } catch (error) {
        console.log("Db not Connected");
    }
}
module.exports={db};

