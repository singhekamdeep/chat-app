import { resendClient, sender } from "../db/resend.js"
import { createWelcomeEmailTemplate } from "./emailTemplate.js"

export const sendWelcomeEmail = async (email, name, clientURL) => {

  if(!sender?.email || !sender?.name){
    throw new Error("Email sender configuration missing (EMAIL_FROM, EMAIL_FROM_NAME)")
  }

  if(!email) throw new Error("Recipient email is required")
  if(!clientURL) throw new Error("clientURL is required")

  const {data, error} = await resendClient.emails.send({
    from: `${sender.name} <${sender.email}>`,
    to: email,
    subject: "Welcom to chat-app ‼",
    html: createWelcomeEmailTemplate(name, clientURL),
    text: `Welcome to chat-app, ${name}! Get Started: ${clientURL}`
  })
 
  if(error){
    console.error("Error sending email, ", error)
    throw new Error("Failed to send welcome email")
  }

  console.log("Welcome email sent successfully", data)
}