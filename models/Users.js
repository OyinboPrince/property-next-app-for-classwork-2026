import { Schema, models, model } from "mongoose";

const UserSchema = new Schema(
  {
    email: {
      type: String,
      unique: [true, "Email already exists"], // Enforces unique emails in the database
      required: [true, "Email is required"], // Field cannot be omitted
      trim: true,
      lowercase: true, // Automatically converts emails to lowercase to prevent duplicates (e.g., User@Test.com vs user@test.com)
    },
    username: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      minlength: [3, "Username must be at least 3 characters long"],
    },
    image: {
      type: String, // Stores the URL string to the user's profile picture or avatar
      default: "", // Falls back to an empty string if no image is uploaded
    },
    bookmarks: [
      {
        type: Schema.Types.ObjectId, // Defines that this array stores Mongoose IDs
        ref: "Property", // Creates a relationship to link directly to your "Property" model
      },
    ],
  },
  {
    // Automatically handles createdAt and updatedAt date flags for you
    timestamps: true,
  },
);

// Compiles the model, safely making sure it doesn't try to re-compile during Next.js hot-reloads
const User = models.User || model("User", UserSchema);

export default User;
