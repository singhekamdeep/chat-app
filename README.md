# chat-app

A full-stack, real-time chat application built with the **MERN** stack (MongoDB, Express, React, Node.js). It features real-time messaging, secure user authentication, global state management, and image sharing capabilities. I've made it to learn about the state management in mern, and real-time communication using socket.io for showing whether the other person is online. If so, & the chat is opened, the messages are delivered instantly.

# Features

- **Real-Time Communication**: Instant messaging and user presence facilitated by **Socket.io**.
- **User Authentication**: Secure signup and login using **JWT** (JSON Web Tokens) and **bcryptjs**, with HTTP-only cookies.
- **Image Sharing**: Upload and share images within chats seamlessly through **Cloudinary**.
- **Global State Management**: Fast, scalable, and lightweight frontend state management using **Zustand**.
- **Modern UI**: A responsive and clean interface built with **Tailwind CSS** and **DaisyUI**.
- **Notifications**: Elegant, real-time toast notifications using **React Hot Toast**.
- **Robust Database**: Data modeling and storage utilizing **MongoDB** and **Mongoose**.

# Tech Stack

## Frontend

- **Framework**: React 19 (via Vite)
- **Routing**: React Router 7
- **State Management**: Zustand
- **Styling**: Tailwind CSS & DaisyUI
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Real-Time**: Socket.io-client

## Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Real-Time**: Socket.io
- **File Uploads**: Cloudinary
- **Authentication**: JWT & bcryptjs
- **Email Service**: Resend
- **Security**: Arcjet
