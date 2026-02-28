import messageModel from "../models/message.model.js"
import cloudinary from "../db/cloudinary.js"
import userModel from "../models/user.model.js"
import { getReceiverSocketId, io } from "../db/socket.js"

export const getAllContacts = async (req, res) => {
  try {
    const loggedInUserId = req.user._id
    const fileterdUsers = await userModel.find({_id: { $ne: loggedInUserId }}).select("-password")

    res.status(200).json(fileterdUsers)
  } catch (error) {
    console.error("Error in getting all contacts, ", error)
    res.status(500).json({message: "Server error"})
  }
}

export const getMessagesByUserId = async (req, res) => {
  try {
    
    const myId = req.user._id
    const {id: userToChatId} = req.params

    const messages = await messageModel.find({
      $or: [
        {senderId: myId, receiverId: userToChatId},
        {senderId: userToChatId, receiverId: myId}
      ]
    })
    res.status(200).json(messages)

  } catch (error) {
    console.error("Error while fetching messages, ", error)
    res.status(500).json({message: "Internal server error"})
  }
}

export const sendMessage = async (req, res) => {
  try {
    
    const {text, image} = req.body
    const {id: receiverId} = req.params
    const senderId = req.user._id

    if(!text && !image){
      return res.status(400).json({message: "Text or image is required"})
    }
    
    if(senderId.equals(receiverId)){
      return res.status(400).json({message: "Cannot send message to yourself"})
    }

    const receiverExists = await userModel.exists({_id: receiverId})
    if(!receiverExists){
      return res.status(400).json({message: "Receiver not found!"})
    }

    let imageUrl
    if(image){
      const uploadResponse = await cloudinary.uploader.upload(image)
      imageUrl = uploadResponse.secure_url
    }

    const newMessage = new messageModel({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    })

    await newMessage.save()

    const receiverSocketId = getReceiverSocketId(receiverId)
    if(receiverId){
      io.to(receiverSocketId).emit("newMessage", newMessage)
    }

    res.status(201).json(newMessage)

  } catch (error) {
    console.log("Error while sending message, ", error)
    res.status(500).json({error: "Internal server error"})
  }
}

export const getChatPartners = async (req, res) => {
  try {
    
    const loggedInUserId = req.user._id

    const messages = await messageModel.find({
      $or: [
        {senderId: loggedInUserId},
        {receiverId: loggedInUserId}
      ]
    })

    const chatsPartnerIds = [
      ...new Set(
        messages.map((msg)=>
          msg.senderId.toString() === loggedInUserId.toString() 
          ? msg.receiverId.toString() 
          : msg.senderId.toString()
        )
      ),
    ]

    const chatPartners = await userModel.find({_id: {$in: chatsPartnerIds}}).select("-password")

    res.status(200).json(chatPartners)

  } catch (error) {
    console.error("Error while getting chat partners, ", error)
    res.status(500).json({message: "Internal server error"})
  }
}