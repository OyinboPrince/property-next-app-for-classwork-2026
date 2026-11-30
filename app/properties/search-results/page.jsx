
import connectDB from "@/config/db";
import Property from "@/models/Property";
import { convertToSerilizableObject } from "@/utils/convertToObject";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import Link from "next/link";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaSlidersH,
  FaArrowRight,
  FaHome,
} from "react-icons/fa";

// Escape special characters in user-provided search terms
const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const SearchResultPage = async ({ searchParams }) => {
  const {
    location = "",
    propertyType = "all",
  } = await searchParams;

  const searchLocation = Array.isArray(location)
    ? location[0] || ""
    : location;

  const selectedType = Array.isArray(propertyType)
    ? propertyType[0] || "all"
    : propertyType;

  await connectDB();

  const query = {};

  // Search property name, description, and address
  if (searchLocation.trim()) {
    const locationPattern = new RegExp(
      escapeRegex(searchLocation.trim()),
      "i"
    );

    query.$or = [
      { name: locationPattern },
      { description: locationPattern },
      { "location.street": locationPattern },
      { "location.city": locationPattern },
      { "location.state": locationPattern },
      { "location.zipcode": locationPattern },
    ];
  }

  // Filter by property type
  if (selectedType && selectedType !== "all") {
    query.type = new RegExp(escapeRegex(selectedType), "i");
  }

  const propertiesQueryResults = await Property.find(query)
    .sort({ createdAt: -1 })
    .lean();

  const properties = convertToSerilizableObject(
    propertiesQueryResults
  );

  const resultCount = properties?.length || 0;

  return (
    <main className="min-h-screen bg-slate-50">
      <SearchBar />

      {/* Search hero */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />

        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
              <FaHome />
              Find your next place
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover a place
              <span className="block text-blue-400">
                you'll love to call home.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Explore properties, compare options, and find a
              space that fits your lifestyle and budget.
            </p>
          </div>

          {/* Search summary */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {searchLocation.trim() && (
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white">
                <FaMapMarkerAlt className="text-blue-400" />
                {searchLocation}
              </div>
            )}

            {selectedType && selectedType !== "all" && (
              <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm capitalize text-white">
                {selectedType}
              </div>
            )}

            {!searchLocation.trim() &&
              (!selectedType || selectedType === "all") && (
                <p className="text-sm text-slate-300">
                  Browse our available property listings.
                </p>
              )}
          </div>
        </div>
      </section>

      {/* Results section */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-sm text-slate-500"
        >
          <Link
            href="/"
            className="transition hover:text-blue-600"
          >
            Home
          </Link>

          <FaArrowRight className="text-xs" />

          <Link
            href="/properties"
            className="transition hover:text-blue-600"
          >
            Properties
          </Link>

          <FaArrowRight className="text-xs" />

          <span className="font-medium text-slate-900">
            Search results
          </span>
        </nav>

        {/* Results toolbar */}
        <div className="mb-8 flex flex-col gap-5 border-b border-slate-200 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
              <FaSlidersH />
              Property discovery
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {searchLocation.trim()
                ? `Properties in ${searchLocation}`
                : "Explore properties"}
            </h2>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              {resultCount === 1
                ? "We found 1 property matching your search."
                : `We found ${resultCount} properties matching your search.`}
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            Browse all properties
            <FaArrowRight />
          </Link>
        </div>

        {/* Property grid */}
        {resultCount > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard
                key={property._id}
                property={property}
              />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm sm:py-20">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FaSearch className="text-3xl" />
            </div>

            <h3 className="mt-6 text-xl font-bold text-slate-900 sm:text-2xl">
              No properties found
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500 sm:text-base">
              We couldn't find any properties matching your
              current search. Try another location or browse all
              available listings.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/properties"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                Browse all properties
                <FaArrowRight />
              </Link>

              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Back to home
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Bottom call to action */}
      {resultCount > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8">
          <div className="rounded-2xl bg-blue-50 p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Still looking for the right place?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore more listings to discover additional options.
              </p>
            </div>

            <Link
              href="/properties"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900 sm:mt-0"
            >
              View all properties
              <FaArrowRight />
            </Link>
          </div>
        </section>
      )}
    </main>
  );
};

export default SearchResultPage;
