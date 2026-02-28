import jwt from 'jsonwebtoken'
import userModel from '../models/user.model.js'
import { ENV } from '../db/env.js'

export const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt
    if(!token){
      return res.status(401).json({message: "Unauthorized - No token provided"})
    }

    const decoded = jwt.verify(token, ENV.JWT_SECRET)
    if(!decoded){
      return res.status(401).json({message: "Invalid token"})
    }

    const user = await userModel.findById(decoded.userId).select("-password")
    if(!user){
      res.status(404).json({message: "User not found"})
    }
    req.user = user
    next()

  } catch (error) {
    console.error("Error in protectRoute middleware, ", error)
    res.status(500).json({message: "Internal server error"})
  }
}