import express from 'express'
import authRouter from './routes/auth.route.js'
import messageRouter from './routes/message.route.js'
import { connectDB } from './db/db.js'
import cors from 'cors'
import { ENV } from './db/env.js'
import cookieParser from 'cookie-parser'
import { app, server } from './db/socket.js'

const PORT = ENV.PORT

app.use(express.json({limit: "5mb"}))
app.use(cookieParser())
app.use(cors({origin: ENV.CLIENT_URL, credentials: true}))

app.use("/api/auth", authRouter)
app.use("/api/message", messageRouter)

server.listen(PORT, ()=>{
  console.log(`Server is runnig on port ${PORT}`)
  connectDB()
})
