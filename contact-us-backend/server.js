
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const path = require("node:path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();

app.use(cors({ origin: "Process.env.Frontend_URL" })); // Allow requests from the frontend URL
app.use(express.json());

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, mobile, eventDate } = req.body;
    const normalizedName = typeof name === "string" ? name.trim() : "";
    const mobileDigits = typeof mobile === "string" ? mobile.replace(/\D/g, "") : "";

    if (!normalizedName || mobileDigits.length < 10 || mobileDigits.length > 15) {
      return res.status(400).json({
        message: "Please enter a name and a valid mobile number"
      });
    }

    // Configure email transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // Send email to admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: "New Contact Us Enquiry for Momento Grapher",
      text: `
        Hey Momento Grapher Team,

        We have New enquiry received for Momento Grapher.

        Please see the details below:

        Name: ${normalizedName}
        Mobile Number: ${mobile}
        Email: ${email}
        Event Date: ${eventDate}

        Thank you,
        The Momento Grapher Contact Server`
    });

    res.status(200).json({
      message: "Your enquiry has been submitted successfully!"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Unable to send email"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
