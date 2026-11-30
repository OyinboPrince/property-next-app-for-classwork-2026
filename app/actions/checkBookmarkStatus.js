"use server";

import connectDB from "@/config/db";
import User from "@/models/Users";
import { getSessionUser } from "@/utils/getSessionUser";

async function checkBookmarkStatus(propertyId) {
  await connectDB();

  const sessionUser = await getSessionUser();
  if (!sessionUser?.userId) {
    return { isBookmarked: false };
  }

  const user = await User.findById(sessionUser.userId);
  if (!user) {
    return { isBookmarked: false };
  }

  return {
    isBookmarked: user.bookmarks.includes(propertyId),
  };
}

export default checkBookmarkStatus;