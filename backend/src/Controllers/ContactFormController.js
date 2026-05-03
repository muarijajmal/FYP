import express from "express";
import { ContactForm } from "../models/ContactFormSchema.js";

const ContactFormController = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    console.log(req.body);

    const newCompliant = await ContactForm.create({
      name: name,
      email: email,
      subject: subject,
      message: message,
    });

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
    });
  } catch (error) {
    console.error(" Error in submitApplication:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export { ContactFormController };
