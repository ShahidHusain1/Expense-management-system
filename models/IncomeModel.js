const mongoose = require('mongoose');

const IncomeSchema = new mongoose.Schema({

   userid: {
      type: String, // Reference to a User model                    
      required: true,
   },

   title: {
      type: String,
      required: true,
      trim: true,
      maxLength: 50
   },
   amount: {
      type: Number,
      required: true,
      maxLength: 20,
      trim: true
   },
   type: {
      type: String,
      default: "income"
   },
   date: {
      type: Date,
      required: true,
   },
   category: {
      type: String,
      required: true,
      trim: true
   },
   description: {

      type: String,
      required: true,
      maxLength: 500,
      trim: true,

   }

}, { timestamps: true })
module.exports = mongoose.model('Income', IncomeSchema)