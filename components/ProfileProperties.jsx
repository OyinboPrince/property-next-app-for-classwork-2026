"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import deleteProperty from "@/app/actions/deleteProperty";
import { toast } from "react-toastify";

const ProfileProperties = ({ properties: initialProperties = [] }) => {
  const [properties, setProperties] = useState(initialProperties);

  const handleDeleteProperty = async (propertyId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this property?"
    );
    if (!confirmed) return;

    await deleteProperty(propertyId);

    // Update state to remove deleted property
    const updatedProperties = properties.filter(
      (property) => property._id !== propertyId
    );
    setProperties(updatedProperties);

    toast.success("Property Deleted Successfully");
  };

  if (!properties || properties.length === 0) {
    return <p className="text-gray-500">You have no property listings yet.</p>;
  }

  return (
    <div className="space-y-6">
      {properties.map((property) => (
        <div className="mb-10" key={property._id}>
          <Link href={`/properties/${property._id}`}>
            <Image
              className="h-32 w-full rounded-md object-cover"
              src={property.images?.[0] || "/images/properties/a1.jpg"}
              alt={property.name || "Property image"}
              width={1000}
              height={200}
            />
          </Link>

          <div className="mt-2">
            <p className="text-lg font-semibold">{property.name}</p>
            <p className="text-gray-600">
              Address: {property.location?.street} {property.location?.city}{" "}
              {property.location?.state}
            </p>
          </div>

          <div className="mt-2 flex items-center gap-2">
            <Link
              href={`/properties/${property._id}/edit`}
              className="bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 transition"
            >
              Edit
            </Link>
            <button
              onClick={() => handleDeleteProperty(property._id)}
              className="bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 transition cursor-pointer"
              type="button"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProfileProperties;