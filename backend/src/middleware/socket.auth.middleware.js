import jwt from "jsonwebtoken"
import userModel from '../models/user.model.js'
import { ENV } from "../db/env.js"

export const socketAuthMiddleware = async (socket, next) => {
  try {
    const token = socket.handshake.headers.cookie
      ?.split("; ")
      .find((row)=>row.startsWith("jwt="))
      ?.split("=")[1]

    if(!token){
      console.log("Socket connection rejected, no token provided")
      return next(new Error("Unauthorized - no token provided"))
    }

    const decoded = jwt.verify(token, ENV.JWT_SECRET)
    if(!decoded){
      console.log("Socket connection rejected: invalid token")
      return next(new Error("Unauthorized - invalid token"))
    }

    const user = await userModel.findById(decoded.userId).select("-password").lean()
    if(!user){
      console.log(("Socket connection rejected: user not found"))
      return next(new Error("User not found"))
    }

    socket.user = user
    socket.userId = user._id.toString()
    console.log(`Socket authenticated for user: ${user.name} (${user._id})`)

    next()

  } catch (error) {
    console.log("Error in socket authentication, ", error.message)
    next(new Error("Unauthorized - Authentication failed"))
  }
}