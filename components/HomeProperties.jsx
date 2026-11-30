import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import connectDB from "@/config/db";
import Property from "@/models/Property";
import SearchBar from "@/components/SearchBar";


const HomeProperties = async () => {
  await connectDB();

  // Fetch properties
  const rawProperties = await Property.find({}).lean();

  // Convert ObjectIds to strings
  const properties = JSON.parse(JSON.stringify(rawProperties));

  // Get 3 properties
  const recentProperties = properties
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <>
      <section className="px-4 py-6">
        <div className="container-xl lg:container m-auto">
          <h2 className="text-3xl font-bold text-blue-500 mb-6 text-center">
            Recent Properties
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentProperties.length === 0 ? (
              <p className="text-center col-span-3">
                No Properties Found
              </p>
            ) : (
              recentProperties.map((property) => (
                <PropertyCard
                  key={property._id}
                  property={property}
                />
              ))
            )}
          </div>
        </div>
      </section>

      <section className="m-auto max-w-lg my-10 px-6">
        <Link
          href="/properties"
          className="block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700"
        >
          View All Properties
        </Link>
      </section>
    </>
  );
};

export default HomeProperties;