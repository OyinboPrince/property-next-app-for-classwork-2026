"use server";

import mongoose from "mongoose";
import connectDB from "@/config/db";
import Message from "@/models/Message";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";

async function markMessageAsRead(messageId) {
  try {
    await connectDB();

    const sessionUser = await getSessionUser();

    if (!sessionUser?.userId) {
      throw new Error("Please log in to continue.");
    }

    // Validate message ID
    if (!mongoose.isValidObjectId(messageId)) {
      throw new Error("Invalid message ID.");
    }

    // Find the message
    const message = await Message.findById(messageId);

    if (!message) {
      throw new Error("Message not found.");
    }

    // Verify that the logged-in user is the recipient
    if (message.recipient.toString() !== sessionUser.userId.toString()) {
      throw new Error("Unauthorized access.");
    }

    // Toggle read/unread status
    message.read = !message.read;

    await message.save();

    // Refresh messages page
    revalidatePath("/messages");

    return {
      success: true,
      read: message.read,
    };
  } catch (error) {
    console.error("Error updating message status:", error);

    return {
      success: false,
      error: error.message || "Unable to update message status.",
    };
  }
}

export default markMessageAsRead;
