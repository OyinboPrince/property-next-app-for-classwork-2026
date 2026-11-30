"use server";
import cloudinary from "@/config/cloudinary";
import connectDB from "@/config/db";
import Property from "@/models/Property";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";

async function deleteProperty(propertyId) {
  await connectDB();

  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    throw new Error("User ID is required");
  }

  const { userId } = sessionUser;

  const property = await Property.findById(propertyId);

  if (!property) throw new Error("Property Not Found");

  // Verify Ownership
  if (property.owner.toString() !== userId) {
    throw new Error("Unauthorized");
  }

  // DELETE FROM CLOUDINARY
  // Extract public ID from image URLs and exclude the .jpg extension
  const publicIds = property.images.map((imageUrl) => {
    const parts = imageUrl.split("/");
    return parts.at(-1).split(".")[0];
  });

  // Delete images from Cloudinary
  if (publicIds.length > 0) {
    for (let publicId of publicIds) {
      try {
        await cloudinary.uploader.destroy(`propertyApp-4class/${publicId}`);
      } catch (error) {
        console.error("Error deleting image from Cloudinary:", error);
      }
    }
  }

  await property.deleteOne();

  revalidatePath("/", "layout");
}

export default deleteProperty;