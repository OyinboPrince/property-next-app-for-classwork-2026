import PropertyCard from "@/components/PropertyCard";
import connectDB from "@/config/db";
import Property from "@/models/Property";
import SearchBar from "@/components/SearchBar";

const PropertiesPage = async (searchParams) => {
  try {
    await connectDB();

    // 1. Fetch data from MongoDB
    const rawProperties = await Property.find({}).lean();
    console.log(searchParams.page)

    // 2. Sanitize MongoDB ObjectIds into clean strings for Next.js serialization
    const properties = JSON.parse(JSON.stringify(rawProperties));

    return (
      <div>
        {/* ... your Search UI code remains the same ... */}
        <SearchBar />

        {/* All Listings */}
        <section className="px-4 py-6">
          <div className="container-xl lg:container m-auto px-4 py-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {!properties || properties.length === 0 ? (
                <div className="col-span-1 md:col-span-3 text-center py-12 text-gray-500">
                  <p className="text-xl font-semibold">No properties found</p>
                </div>
              ) : (
                properties.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))
              )}
            </div>
          </div>
        </section>

        {/* ... your Pagination UI code remains the same ... */}
      </div>
    );
  } catch (error) {
    console.error("Database connection failed:", error);
    return (
      <div className="text-center py-12 text-red-500">
        <p className="text-xl font-semibold">Failed to load properties.</p>
        <p className="text-sm mt-1">
          Please check database connection settings.
        </p>
      </div>
    );
  }
};

export default PropertiesPage;
