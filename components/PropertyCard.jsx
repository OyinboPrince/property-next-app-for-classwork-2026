"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaBed,
  FaBath,
  FaRulerCombined,
  FaMoneyBill,
  FaMapMarker,
} from "react-icons/fa";

import { useCurrency } from "@/components/CurrencyContext";
import { formatPrice } from "@/utils/formatPrice";

const RATE_BADGES = [
  { key: "nightly", label: "Nightly" },
  { key: "weekly", label: "Weekly" },
  { key: "monthly", label: "Monthly" },
];

const getRateDisplay = ({ rates, currency }) => {
  if (rates?.monthly != null) {
    return `${formatPrice(rates.monthly, currency)}/mo`;
  }

  if (rates?.weekly != null) {
    return `${formatPrice(rates.weekly, currency)}/wk`;
  }

  if (rates?.nightly != null) {
    return `${formatPrice(rates.nightly, currency)}/night`;
  }

  return null;
};

const PropertyCard = ({ property }) => {
  const { currency, ready } = useCurrency();

  const propertyId = String(property._id);

  // Default to NGN until the saved currency preference loads.
  const selectedCurrency = ready ? currency : "NGN";

  const rateDisplay = getRateDisplay({
    rates: property.rates,
    currency: selectedCurrency,
  });

  const location = [property.location?.city, property.location?.state]
    .filter(Boolean)
    .join(", ");

  const imageSrc = property.images?.[0] || "/images/properties/no-image.jpg";

  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-white shadow-md">
      <div>
        <Link
          href={`/properties/${propertyId}`}
          className="group block overflow-hidden"
        >
          <Image
            src={imageSrc}
            alt={property.name || "Property image"}
            width={600}
            height={400}
            className="h-48 w-full rounded-t-xl object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>

        <div className="p-4">
          <div className="mb-6 text-left md:text-center lg:text-left">
            <div className="text-sm text-gray-600">{property.type}</div>

            <h3 className="text-xl font-bold text-gray-800">{property.name}</h3>
          </div>

          {/* Currency-aware price badge */}
          {rateDisplay && (
            <span className="absolute right-[10px] top-[10px] rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-blue-600 shadow-sm">
              {rateDisplay}
            </span>
          )}

          {/* Property stats */}
          <div className="mb-4 flex justify-center gap-4 text-sm text-gray-500">
            <p className="flex items-center gap-2">
              <FaBed className="text-gray-600" />
              {property.beds}
              <span className="md:hidden lg:inline">Beds</span>
            </p>

            <p className="flex items-center gap-2">
              <FaBath className="text-gray-600" />
              {property.baths}
              <span className="md:hidden lg:inline">Baths</span>
            </p>

            <p className="flex items-center gap-2">
              <FaRulerCombined className="text-gray-600" />
              {property.square_feet?.toLocaleString() ?? "N/A"}
              <span className="md:hidden lg:inline">sqft</span>
            </p>
          </div>

          {/* Available rate types */}
          <div className="mb-4 flex justify-center gap-4 text-xs font-semibold text-green-900">
            {RATE_BADGES.filter(({ key }) => property.rates?.[key] != null).map(
              ({ key, label }) => (
                <p key={key} className="flex items-center gap-2">
                  <FaMoneyBill className="inline text-base" />
                  {label}
                </p>
              ),
            )}
          </div>

          <div className="mb-5 border border-gray-100" />
        </div>
      </div>

      {/* Property card footer */}
      <div className="px-4 pb-4">
        <div className="flex flex-col items-center justify-between gap-2 lg:flex-row">
          <div className="flex items-center gap-2 text-sm text-orange-700">
            <FaMapMarker className="inline text-lg" />
            <span>{location || "Location unavailable"}</span>
          </div>

          <Link
            href={`/properties/${propertyId}`}
            className="h-[36px] w-full rounded-lg bg-blue-500 px-4 py-2 text-center text-sm font-medium text-white transition duration-200 hover:bg-blue-600 lg:w-auto"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
