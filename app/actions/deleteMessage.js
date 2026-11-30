"use server";

import mongoose from "mongoose";
import connectDB from "@/config/db";
import Message from "@/models/Message";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";

async function deleteMessage(messageId) {
  try {
    await connectDB();

    // Verify logged-in user
    const sessionUser = await getSessionUser();

    if (!sessionUser?.userId) {
      throw new Error("Please log in to continue.");
    }

    const { userId } = sessionUser;

    // Validate message ID
    if (!mongoose.isValidObjectId(messageId)) {
      throw new Error("Invalid message ID.");
    }

    // Find message
    const message = await Message.findById(messageId);

    if (!message) {
      throw new Error("Message not found.");
    }

    // Verify ownership
    if (message.recipient.toString() !== userId.toString()) {
      throw new Error("Unauthorized access.");
    }

    // Delete message
    await message.deleteOne();

    // Refresh messages page
    revalidatePath("/messages");

    return {
      success: true,
    };
  } catch (error) {
    console.error("Error deleting message:", error);

    return {
      success: false,
      error: error.message || "Unable to delete message.",
    };
  }
}

export default deleteMessage;
