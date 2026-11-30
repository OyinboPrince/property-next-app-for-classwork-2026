import PropertyCard from "@/components/PropertyCard";
import connectDB from "@/config/db";
import User from "@/models/Users";
import { getSessionUser } from "@/utils/getSessionUser";

const SavedPropertiesPage = async () => {
  await connectDB();

  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    throw new Error("User ID is required");
  }

  const { userId } = sessionUser;

  // Fetch user and populate bookmarks
  const user = await User.findById(userId).populate("bookmarks");
  const bookmarks = user?.bookmarks || [];

  return (
    <section className="px-4 py-6">
      <div className="container-xl lg:container m-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-6">Your Saved Properties</h1>

        {/* <!-- Listing 1 --> */}

        {bookmarks.length === 0 ? (
          <p>You have no saved properties.</p>
        ) : (
          bookmarks.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))
        )}
      </div>
    </section>
  );
};

export default SavedPropertiesPage;
