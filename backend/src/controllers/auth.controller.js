import cloudinary from "../db/cloudinary.js"
import { ENV } from "../db/env.js"
import { generateToken } from "../db/utils.js"
import { sendWelcomeEmail } from "../emails/emailHandler.js"
import userModel from "../models/user.model.js"
import bcrypt from 'bcryptjs'


export const signup = async (req, res) => {
  const {name, email, password} = req.body

  try {
    if(!name || !email || !password){
      return res.status(400).json({message: "All fields are required"})
    }

    if(password.length < 6){
      return res.status(400).json({message: "Password must be 6 characters"})
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if(!emailRegex.test(email)){
      return res.status(400).json({message: "Email is invalid"})
    }

    const user = await userModel.findOne({email})
    if(user){
      return res.status(400).json({message: "User already exists"})
    }

    const hash = await bcrypt.hash(password, 10)

    const newUser = new userModel({
      email,
      name,
      password : hash,
    })

    if(newUser){
      const savedUser = await newUser.save()
      generateToken(savedUser._id, res) // storing the cookie

      res.status(201).json({
        _id : savedUser._id,
        name : savedUser.name,
        email : savedUser.email,
        profilePic : savedUser.profilePic
      })

      try {
        await sendWelcomeEmail(savedUser.email, savedUser.name, ENV.CLIENT_URL)
      } catch (error) {
        console.error("Failed to send welcome email, ", error)
      }

    } else{
      res.status(400).json({message: "Invalid user data"})
    }

  } catch (error) {
    console.log("Error while signing in, ", error)
    res.status(500).json({message: "Internal server error"})
  }
}

export const login = async (req, res) => {
  const {email, password} = req.body

  if(!email || !password){
    return res.status(400).json({message:"Email and password are required to login"})
  }
  
  try {

    const user = await userModel.findOne({email})
    if(!user) return res.status(400).json({message:"Invalid credentials"})

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if(!isPasswordValid) return res.status(400).json({message:"Invalid credentials"})

    generateToken(user._id, res)

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      profilePic: user.profilePic
    })

  } catch (error) {
    console.error("Eror while logging in, ", error)
    res.status(500).json({message: "Internal server error"})
  }
}

export const logout = async (_, res) => {
  res.cookie("jwt","",{maxAge: 0})
  res.status(200).json({message: "logged out successfully"})
}

export const updateProfile = async (req, res) => {
  
  try {
    
    const {profilePic} = req.body
    if(!profilePic) return res.status(400).json({message: "Profile pic is required"})
    
    const userId = req.user._id
    const uploadResponse = await cloudinary.uploader.upload(profilePic)

    const updatedUser = await userModel.findByIdAndUpdate(
      userId, 
      {profilePic: uploadResponse.secure_url},
      {new: true},
    ).select("-password")

    res.status(200).json(updatedUser)

  } catch (error) {
    console.error("Error in updating profile pic, ", error)
    res.status(500).json({message: "Internal server error"})
  }
}