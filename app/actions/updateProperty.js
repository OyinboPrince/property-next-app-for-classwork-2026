"use server";

import connectDB from "@/config/db";
import Property from "@/models/Property";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function updateProperty(propertyId, formData) {
  await connectDB();

  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    throw new Error("User ID is required");
  }

  const { userId } = sessionUser;

  const existingProperty = await Property.findById(propertyId);

  // 1. Check if property exists
  if (!existingProperty) {
    throw new Error("Property not found");
  }

  // 2. Verify ownership
  if (existingProperty.owner.toString() !== userId) {
    throw new Error("The current user does not own this property");
  }

  // 3. Extract amenities list
  const amenities = formData.getAll("amenities");

  // 4. Map form input names correctly to schema
  const propertyData = {
    owner: userId,
    type: formData.get("type"),
    name: formData.get("name"),
    description: formData.get("description"),
    location: {
      street: formData.get("street"),
      city: formData.get("city"),
      state: formData.get("state"),
      zipcode: formData.get("zipcode"),
    },
    beds: formData.get("beds"),
    baths: formData.get("baths"),
    square_feet: formData.get("square_feet"),
    amenities,
    rates: {
      nightly: formData.get("nightly_rate"),
      weekly: formData.get("weekly_rate"),
      monthly: formData.get("monthly_rate"),
    },
    seller_info: {
      name: formData.get("seller_name"),
      email: formData.get("seller_email"),
      phone: formData.get("seller_phone"),
    },
  };

  // 5. Update database document
  const updatedProperty = await Property.findByIdAndUpdate(
    propertyId,
    propertyData,
    { new: true }
  );

  revalidatePath("/", "layout");

  redirect(`/properties/${updatedProperty._id}`);
}

export default updateProperty;    