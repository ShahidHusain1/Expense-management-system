const express=require('express');
const { loginController, registerController, forgetpasswordController, updateProfileController } = require('../controlles/userController');
const { requireSignIn } = require('../middlewares/authMiddleware');
const userModel = require('../models/userModel');
const jwt=require("jsonwebtoken");
const nodemailer = require('nodemailer');
const bcrypt=require("bcrypt");
const router=express.Router();



router.post('/login',loginController);
router.post('/register',registerController);


router.put('/update-profile',requireSignIn,updateProfileController);
//router.post('/forgot-password',forgetpasswordController);


router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    
    // Check if the user exists
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({ success: false, message: "User not registered" });
    }

    // Generate a token for password reset
    const token = jwt.sign({ id: user._id }, "your_jwt_secret_key", { expiresIn: '1d' });

    // Configure the transporter for sending emails
    const transporter = nodemailer.createTransport({
      service: 'shane.terry@ethereal.email',
  auth: {
    user: 'shane.terry@ethereal.email',
    pass: '9QHDjWGtjynWuhGDYy'
  }
    });

    // Email options
    const mailOptions = {
      from: 'your_email@gmail.com',
      to: email,
      subject: 'Reset your password',
      text: `Click this link to reset your password: http://localhost:3000/reset-password/${user._id}/${token}`
    };

    // Send the email
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Error sending email:", error);
        return res.status(500).send({ success: false, message: "Failed to send email" });
      } else {
        console.log("Email sent:", info.response);
        return res.send({ success: true, message: "Password reset link sent to your email" });
      }
    });
  } catch (error) {
    console.error("Error in /forgot-password route:", error);
    return res.status(500).send({ success: false, message: "An error occurred" });
  }
});


router.get("/user-auth", requireSignIn, (req, res) => {
    res.status(200).send({ ok: true });
  });



  router.post('/reset-password/:id/:token', async (req, res) => {
    const { id, token } = req.params;
    const { password } = req.body;

    if (!password) {
        return res.status(400).json({ Status: "Password is required" });
    }

    // Verify JWT token
    jwt.verify(token, "your_jwt_secret_key", async (err, decoded) => {
        if (err) {
            console.error('Token verification error:', err);
            return res.status(400).json({ Status: "Error with token", Error: err.message });
        }

        try {
            // Hash the new password
            const hash = await bcrypt.hash(password, 10);

            // Find user and update password
            const user = await userModel.findByIdAndUpdate(id, { password: hash }, { new: true });

            if (!user) {
                return res.status(404).json({ Status: "User not found" });
            }

            res.status(200).json({ Status: "Success" });
        } catch (err) {
            console.error('Database update error:', err);
            res.status(500).json({ Status: "Update failed", Error: err.message });
        }
    });
});
module.exports=router;