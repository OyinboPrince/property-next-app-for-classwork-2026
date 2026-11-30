"use server";

import connectDB from "@/config/db";
import Message from "@/models/Message";
import { getSessionUser } from "@/utils/getSessionUser";

async function getUnreadMessageCount() {
  try {
    await connectDB();

    const sessionUser = await getSessionUser();

    if (!sessionUser?.userId) {
      return { count: 0 };
    }

    const count = await Message.countDocuments({
      recipient: sessionUser.userId,
      read: false,
    });

    return { count };
  } catch (error) {
    console.error("Failed to get unread count:", error);
    return { count: 0 };
  }
}

export default getUnreadMessageCount;