const bcrypt=require("bcrypt");


const userModel = require("../models/userModel");
const JWT =require("jsonwebtoken");
require("dotenv").config()

exports.loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    //validation
    if (!email || !password) {
      return res.status(404).send({
        success: false,
        message: "Invalid email or password",
      });
    }
    //check user
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Email is not registerd",
      });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(200).send({
        success: false,
        message: "Invalid Password",
      });
    }
    //token
    const token = await JWT.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.status(200).send({
      success: true,
      message: "login successfully",
      user: {
        _id: user._id,
        email: user.email,
        username: user.username,
        phone:user.phone,
        address:user.address
      },
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in login",
      error,
    });
  }


    
};


exports.registerController = async (req, res) => {
  try {
    const {email,username,phone,address, password, confirmPassword } = req.body;
    //validations

    if (!email) {
      return res.send({ message: "Email is Required" });
    }
    if (!username) {
      return res.send({ error: "Name is Required" });
    }
    if(!phone){
      return res.send({message:"Phone no Requried"});
    }
    if(!address){
      return res.send({message:"address no Requried"});
    }
    if (!password) {
      return res.send({ message: "Password is Required" });
    }
    if (!confirmPassword) {
      return res.send({ message: "Password is Required" });
    }
    //check user
    const exisitingUser = await userModel.findOne({ email });
    //exisiting user
    if (exisitingUser) {
      return res.status(200).send({
        success: false,
        message: "Already Register please login",
      });
    }
    //register user
    const hashedPassword = await bcrypt.hash(password, 10)
    //save
    const user = await new userModel({
      email,
      username,
      phone,
      address,
      password: hashedPassword,
   
    }).save();

    res.status(201).send({
      success: true,
      message: "User Register Successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Errro in Registeration",
      error,
    });
  }
};


exports.forgetpasswordController = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    // Validate input
    if (!email) {
      return res.status(400).send({ message: "Email is required" });
    }
    if (!newPassword) {
      return res.status(400).send({ message: "New Password is required" });
    }

    // Check if user exists
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).send({
        success: false,
        message: "Email not registered",
      });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update the user's password
    await userModel.findByIdAndUpdate(user._id, { password: hashedPassword });

    // Respond with success
    res.status(200).send({
      success: true,
      message: 'Password Reset Successfully',
    });

  } catch (error) {
    console.error("Error in forgetpasswordController:", error);
    res.status(500).send({
      success: false,
      message: "Something went wrong",
      error: error.message || error,
    });
  }
};



exports.updateProfileController=async(req,res)=>{
  try {
    const {username,email,address, phone}=req.body;
    const user=await userModel.findById(req.user._id);
 

    const updateUser= await userModel.findByIdAndUpdate(req.user._id,{
username:username || user.username,
email:email || user.email,
phone :phone || user.phone,
address:address || user.address,
    },{new:true})
    res.status(200).send({
      success:true,
      message:"Profile updated successfully",
      updateUser,
    })
  } catch (error) {
    return res.status(400).send({
      success:false,
      message:"Error whilte update profile",
      error
    })
  }
}





exports.authController=async(req,res)=>{
  try {
    const user=await userModel.findOne({_id: req.body.userId})

    if(!user){
      return res.status(200).send({
        message:"user not found",
        success:false
      })
    }
    else{
      res.status(200).send({
        success:true,
        data:{
          username:user.username,
          email:user.email
        }
      })
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({
message:'auth error',
success:false,
error
    })

  }

}
