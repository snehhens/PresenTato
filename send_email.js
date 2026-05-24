/**
 * PresenTato — Standalone Headless SMTP Emailer Script
 * 
 * Instructions:
 * 1. Run `npm install nodemailer` in your project folder.
 * 2. Configure your SMTP transport options below (e.g. Gmail App Password or SendGrid key).
 * 3. Run: `node send_email.js` to dispatch your presentation directly to your recipient!
 */

const nodemailer = require('nodemailer');

// 1. Configure SMTP Transporter credentials
// WARNING: Never hardcode real production passwords in code repo. Use process.env variables.
const SMTP_CONFIG = {
  host: "smtp.gmail.com", // e.g. smtp.gmail.com, smtp.mailtrap.io, etc.
  port: 465,
  secure: true, // true for port 465, false for other ports
  auth: {
    user: "your.email@gmail.com",       // Your SMTP email account address
    pass: "xxxx xxxx xxxx xxxx"         // Your SMTP account app-specific password
  }
};

// 2. Email payload details
const mailDetails = {
  from: '"PresenTato Design Partner" <partner@presentato.io>', // Sender display address
  to: "recipient.address@domain.com",                          // Recipient email address
  subject: "🌌 Beautiful Slide Presentation Designed for You", // Subject line
  text: `Hi design partner,

I built a beautiful slide presentation review for our project! You can open the live interactive design and play the widescreen slideshow inside your browser:

Explore Live Presentation: https://presentato.io/s/6fd82c1

Best regards,
PresenTato Partner`,
  
  html: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #2F313D; max-width: 600px; margin: 0 auto; border: 1px solid #E4E4E6; border-radius: 8px; padding: 24px;">
      <h2 style="color: #7A00FF; border-bottom: 2px solid #7A00FF; padding-bottom: 12px; margin-top: 0;">🌌 PresenTato Collaboration Invite</h2>
      <p>Hi design partner,</p>
      <p>Here is the live presentation slideshow deck I built for our project workspace review. You can open, view, and navigate slides seamlessly in your browser:</p>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="https://presentato.io/s/6fd82c1" style="background: #7A00FF; color: #FFF; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">Explore Live Presentation Player</a>
      </div>
      
      <p style="font-size: 12px; color: #777;">If the button above does not load, copy and paste this URL into your browser address bar: https://presentato.io/s/6fd82c1</p>
      
      <hr style="border: 0; border-top: 1px solid #EEE; margin: 20px 0;">
      <p style="font-size: 11px; color: #999; margin: 0;">Sent automatically via PresenTato Web Application — Premium presentation & poster sharing.</p>
    </div>
  `
};

// 3. Dispatch Email function
async function main() {
  console.log("Initializing SMTP dispatch transporter...");
  const transporter = nodemailer.createTransport(SMTP_CONFIG);
  
  try {
    const info = await transporter.sendMail(mailDetails);
    console.log("✔ Email campaign dispatched successfully!");
    console.log("Message ID Details:", info.messageId);
  } catch (error) {
    console.error("❌ Email dispatch failed due to authentication limits.");
    console.error(error.message);
    console.log("\nQuick Troubleshooting:");
    console.log("1. Make sure your Gmail account has '2-Step Verification' enabled.");
    console.log("2. Generate a custom 'App Password' from your Google Account settings, rather than using your standard password.");
  }
}

main();
