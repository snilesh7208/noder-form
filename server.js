const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: email,
      to: process.env.EMAIL_USER,
      subject: `New Contact Form Message from ${name}`,
      text: `Sender Email: ${email}\n\nMessage:\n${message}`,
    });

    res.json({ success: true, message: "Email Sent Successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Email Failed" });
  }
});

app.listen(10000, () => console.log("Server running on port 10000"));
