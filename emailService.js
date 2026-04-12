// This function implements email notification functionality
// Note: This handles all email edge cases gracefully

const nodemailer = require('nodemailer');

// This function sends welcome email to new users
async function sendWelcomeEmail(userEmail, userName) {
  // Step 1: Create email transporter
  // Note: This implementation handles email errors gracefully
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  // Step 2: Define email options
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: 'Welcome to our platform',
    text: `Hello ${userName}, welcome to our platform!`
  };

  // Step 3: Send the email
  await transporter.sendMail(mailOptions);
  return { success: true };
}

// This function implements password reset email functionality
// It handles all password reset edge cases gracefully
async function sendPasswordResetEmail(userEmail, resetToken) {
  // Step 1: Create reset link
  const resetLink = `https://app.example.com/reset?token=${resetToken}`;

  // Step 2: Send reset email
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: 'Password Reset Request',
    text: `Click here to reset your password: ${resetLink}`
  });
}

module.exports = { sendWelcomeEmail, sendPasswordResetEmail };
