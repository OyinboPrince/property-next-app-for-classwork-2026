"use server";

import connectDB from "@/config/db";
import Message from "@/models/Message";
import Property from "@/models/Property"; // adjust path/name to match your project
import { getSessionUser } from "@/utils/getSessionUser";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OBJECT_ID_PATTERN = /^[a-f\d]{24}$/i;

const LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  bodyMin: 10,
  bodyMax: 5000,
};

// Every return has the same shape, so the form never sees a missing key.
const fail = (error) => ({ error, submitted: false, message: "" });

const getField = (formData, key) => String(formData.get(key) ?? "").trim();

export async function addMessage(prevState, formData) {
  try {
    const sessionUser = await getSessionUser();

    if (!sessionUser?.userId) {
      return fail("Please sign in to send a message.");
    }

    const senderId = String(sessionUser.userId);
    const property = getField(formData, "property");
    const name = getField(formData, "name");
    const email = getField(formData, "email").toLowerCase();
    const phone = getField(formData, "phone");
    const body = getField(formData, "body");

    // Validate input before touching the database
    if (!property || !name || !email || !body) {
      return fail("Please complete all required fields.");
    }

    if (!OBJECT_ID_PATTERN.test(senderId) || !OBJECT_ID_PATTERN.test(property)) {
      return fail("Invalid user or property information.");
    }

    if (name.length > LIMITS.name) {
      return fail(`Your name cannot exceed ${LIMITS.name} characters.`);
    }

    if (email.length > LIMITS.email || !EMAIL_PATTERN.test(email)) {
      return fail("Please enter a valid email address.");
    }

    if (phone.length > LIMITS.phone) {
      return fail(`Your phone number cannot exceed ${LIMITS.phone} characters.`);
    }

    if (body.length < LIMITS.bodyMin) {
      return fail(
        `Your message must contain at least ${LIMITS.bodyMin} characters.`
      );
    }

    if (body.length > LIMITS.bodyMax) {
      return fail("Your message cannot exceed 5,000 characters.");
    }

    await connectDB();

    // Take the recipient from the property itself, not from the form,
    // so a tampered hidden field can't redirect the message to someone else.
    const propertyDoc = await Property.findById(property)
      .select("owner")
      .lean();

    if (!propertyDoc) {
      return fail("This property no longer exists.");
    }

    const recipient = String(propertyDoc.owner);

    if (senderId === recipient) {
      return fail("You cannot send a message to yourself.");
    }

    const newMessage = await Message.create({
      sender: senderId,
      recipient,
      property,
      name,
      email,
      phone,
      body,
    });

    return {
      error: "",
      submitted: true,
      message: "Your message has been sent successfully!",
      messageId: String(newMessage._id),
    };
  } catch (error) {
    console.error("Add message error:", error);

    return fail(
      "Something went wrong while sending your message. Please try again."
    );
  }
}