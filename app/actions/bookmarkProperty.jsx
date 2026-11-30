"use server";
import connectDB from "@/config/db";
import User from "@/models/Users";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";

async function bookmarkProperty(propertyId) {
  await connectDB();

  const sessionUser = await getSessionUser();
  if (!sessionUser?.userId) {
    throw new Error("User ID is required");
  }

  const user = await User.findById(sessionUser.userId);
  if (!user) {
    throw new Error("User not found");
  }

  const wasBookmarked = user.bookmarks.includes(propertyId);

  if (wasBookmarked) {
    user.bookmarks.pull(propertyId);
  } else {
    user.bookmarks.push(propertyId);
  }

  await user.save();

  revalidatePath("/properties/saved", "page");

  return {
    message: wasBookmarked ? "Bookmark removed" : "Bookmark added",
    isBookmarked: !wasBookmarked,
  };
}

export default bookmarkProperty;