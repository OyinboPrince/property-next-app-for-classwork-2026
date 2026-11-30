import mongoose from "mongoose";
import { notFound } from "next/navigation";
import Link from "next/link";
import connectDB from "@/config/db";
import Property from "@/models/Property";

import HeaderImage from "@/components/HeaderImage";
import SearchBar from "@/components/SearchBar";
import PropertyImages from "@/components/PropertyImages";
import Sidebar from "@/components/Sidebar";
import PropertyPrice from "@/components/PropertyPrice";

import {
  FaArrowLeft,
  FaBed,
  FaBath,
  FaRulerCombined,
  FaTimes,
  FaCheck,
  FaMapMarkerAlt,
} from "react-icons/fa";

const RATE_OPTIONS = [
  { key: "nightly", label: "Nightly" },
  { key: "weekly", label: "Weekly" },
  { key: "monthly", label: "Monthly" },
];

const PropertyPage = async ({ params }) => {
  // Next.js 16: params is asynchronous
  const { id } = await params;

  // Validate the MongoDB ObjectId
  if (!mongoose.isValidObjectId(id)) {
    notFound();
  }

  await connectDB();

  const propertyDoc = await Property.findById(id).lean();

  if (!propertyDoc) {
    notFound();
  }

  // Convert MongoDB values into plain serializable values
  const property = JSON.parse(JSON.stringify(propertyDoc));

  return (
    <>
      <SearchBar />

      <HeaderImage property={property} />

      {/* BACK TO PROPERTIES */}
      <section>
        <div className="container m-auto py-6 px-6">
          <Link
            href="/properties"
            className="text-blue-500 hover:text-blue-600 flex items-center"
          >
            <FaArrowLeft className="mr-2" />
            Back to Properties
          </Link>
        </div>
      </section>

      {/* PROPERTY INFORMATION */}
      <section className="bg-blue-50">
        <div className="max-w-7xl mx-auto py-10 px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <main className="lg:col-span-2">
              {/* BASIC INFORMATION */}
              <div className="bg-white text-black p-6 rounded-lg shadow-md text-center md:text-left">
                <div className="text-black mb-4">{property.type}</div>

                <h1 className="text-3xl font-bold mb-4">{property.name}</h1>

                <div className="text-gray-800 mb-4 flex items-center justify-center md:justify-start">
                  <FaMapMarkerAlt className="text-lg text-orange-700 mr-2" />

                  <p className="text-orange-700">
                    {[
                      property.location?.street,
                      property.location?.city,
                      property.location?.state,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                </div>

                {/* RATES & OPTIONS */}
                <h3 className="text-lg font-bold my-6 bg-gray-800 text-white p-2">
                  Rates &amp; Options
                </h3>

                <div className="flex flex-col md:flex-row justify-around">
                  {RATE_OPTIONS.map(({ key, label }, index) => {
                    const rate = property.rates?.[key];
                    const isLast = index === RATE_OPTIONS.length - 1;

                    return (
                      <div
                        key={key}
                        className={`flex items-center justify-center mb-4 pb-4 md:pb-0 ${
                          isLast ? "" : "border-b border-gray-200 md:border-b-0"
                        }`}
                      >
                        <div className="text-gray-500 mr-2 font-bold">
                          {label}
                        </div>

                        {rate != null && rate !== "" ? (
                          <div className="text-2xl font-bold text-blue-500">
                            <PropertyPrice amount={rate} />
                          </div>
                        ) : (
                          <FaTimes
                            className="text-red-600 text-xl"
                            aria-label="Not available"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* DESCRIPTION & DETAILS */}
              <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                <h3 className="text-lg text-black font-bold mb-6">
                  Description &amp; Details
                </h3>

                <div className="flex justify-center gap-4 text-blue-500 mb-4 text-xl space-x-9">
                  <p className="flex items-center">
                    <FaBed className="mr-2" />
                    {property.beds}
                    <span className="hidden sm:inline ml-1">Beds</span>
                  </p>

                  <p className="flex items-center">
                    <FaBath className="mr-2" />
                    {property.baths}
                    <span className="hidden sm:inline ml-1">Baths</span>
                  </p>

                  <p className="flex items-center">
                    <FaRulerCombined className="mr-2" />
                    {property.square_feet?.toLocaleString()}
                    <span className="hidden sm:inline ml-1">sqft</span>
                  </p>
                </div>

                <p className="text-gray-600 leading-7">
                  {property.description ||
                    "No description available for this property."}
                </p>
              </div>

              {/* AMENITIES */}
              <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                <h3 className="text-lg text-black font-bold mb-6">Amenities</h3>

                {property.amenities?.length > 0 ? (
                  <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-3 list-none">
                    {property.amenities.map((amenity, index) => (
                      <li
                        key={`${amenity}-${index}`}
                        className="flex items-center text-gray-700"
                      >
                        <FaCheck className="text-green-600 mr-2" />
                        {amenity}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500">
                    No amenities listed for this property.
                  </p>
                )}
              </div>

              {/* MAP */}
              <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                <h3 className="text-lg text-black font-bold mb-4">Location</h3>

                <div
                  id="map"
                  className="w-full h-64 bg-gray-500 rounded-lg flex items-center justify-center"
                >
                  <div className="text-center text-gray-800">
                    <FaMapMarkerAlt className="text-3xl mx-auto mb-2 text-orange-600" />

                    <p>
                      {[property.location?.city, property.location?.state]
                        .filter(Boolean)
                        .join(", ")}
                    </p>

                    <p className="text-sm mt-1">Map integration coming soon</p>
                  </div>
                </div>
              </div>
            </main>

            <Sidebar property={property} />
          </div>
        </div>
      </section>

      <PropertyImages images={property.images} />
    </>
  );
};

export default PropertyPage;
