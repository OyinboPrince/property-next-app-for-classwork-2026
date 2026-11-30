"use client";

import updateProperty from "@/app/actions/updateProperty";

const PROPERTY_TYPES = [
  "Apartment",
  "Condo",
  "House",
  "Cabin Or Cottage",
  "Room",
  "Studio",
  "Other",
];

const AMENITIES = [
  ["amenity_wifi", "Wifi"],
  ["amenity_kitchen", "Full Kitchen"],
  ["amenity_washer_dryer", "Washer & Dryer"],
  ["amenity_free_parking", "Free Parking"],
  ["amenity_pool", "Swimming Pool"],
  ["amenity_hot_tub", "Hot Tub"],
  ["amenity_24_7_security", "24/7 Security"],
  ["amenity_wheelchair_accessible", "Wheelchair Accessible"],
  ["amenity_elevator_access", "Elevator Access"],
  ["amenity_dishwasher", "Dishwasher"],
  ["amenity_gym_fitness_center", "Gym/Fitness Center"],
  ["amenity_air_conditioning", "Air Conditioning"],
  ["amenity_balcony_patio", "Balcony/Patio"],
  ["amenity_smart_tv", "Smart TV"],
  ["amenity_coffee_maker", "Coffee Maker"],
];

const RATES = [
  ["weekly", "Weekly"],
  ["monthly", "Monthly"],
  ["nightly", "Nightly"],
];

const inputClass = "border rounded w-full py-2 px-3";
const labelClass = "block text-gray-700 font-bold mb-2";

const PropertyEditForm = ({ property = {} }) => {
  // Bind the property ID to the server action
  const updatePropertyById = updateProperty.bind(
    null,
    property._id?.toString()
  );

  const amenities = property.amenities ?? [];

  return (
    <form action={updatePropertyById}>
      <h2 className="text-3xl font-semibold text-center mb-6">Edit Property</h2>

      {/* Property Type */}
      <div className="mb-4">
        <label htmlFor="type" className={labelClass}>
          Property Type
        </label>
        <select
          id="type"
          name="type"
          className={inputClass}
          defaultValue={property.type ?? "Apartment"}
          required
        >
          {PROPERTY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Listing Name */}
      <div className="mb-4">
        <label htmlFor="name" className={labelClass}>
          Listing Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className={inputClass}
          placeholder="e.g. Beautiful Apartment In Miami"
          defaultValue={property.name ?? ""}
          required
        />
      </div>

      {/* Description */}
      <div className="mb-4">
        <label htmlFor="description" className={labelClass}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          className={inputClass}
          rows={4}
          placeholder="Add an optional description of your property"
          defaultValue={property.description ?? ""}
        />
      </div>

      {/* Location */}
      <fieldset className="mb-4 bg-blue-50 p-4 rounded">
        <legend className={labelClass}>Location</legend>

        <input
          type="text"
          id="street"
          name="street"
          aria-label="Street"
          className={`${inputClass} mb-2`}
          placeholder="Street"
          defaultValue={property.location?.street ?? ""}
        />
        <input
          type="text"
          id="city"
          name="city"
          aria-label="City"
          className={`${inputClass} mb-2`}
          placeholder="City"
          defaultValue={property.location?.city ?? ""}
          required
        />
        <input
          type="text"
          id="state"
          name="state"
          aria-label="State"
          className={`${inputClass} mb-2`}
          placeholder="State"
          defaultValue={property.location?.state ?? ""}
          required
        />
        <input
          type="text"
          id="zipcode"
          name="zipcode"
          aria-label="Zipcode"
          className={inputClass}
          placeholder="Zipcode"
          defaultValue={property.location?.zipcode ?? ""}
        />
      </fieldset>

      {/* Property Details */}
      <div className="mb-4 flex flex-wrap -mx-2">
        {[
          ["beds", "Beds", property.beds],
          ["baths", "Baths", property.baths],
          ["square_feet", "Square Feet", property.square_feet],
        ].map(([id, label, value]) => (
          <div key={id} className="w-full sm:w-1/3 px-2 mb-4 sm:mb-0">
            <label htmlFor={id} className={labelClass}>
              {label}
            </label>
            <input
              type="number"
              id={id}
              name={id}
              min={0}
              className={inputClass}
              defaultValue={value ?? 0}
              required
            />
          </div>
        ))}
      </div>

      {/* Amenities */}
      <fieldset className="mb-4">
        <legend className={labelClass}>Amenities</legend>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {AMENITIES.map(([id, label]) => (
            <div key={id}>
              <input
                type="checkbox"
                id={id}
                name="amenities"
                value={label}
                className="mr-2"
                defaultChecked={amenities.includes(label)}
              />
              <label htmlFor={id}>{label}</label>
            </div>
          ))}
        </div>
      </fieldset>

      {/* Rates */}
      <fieldset className="mb-4 bg-blue-50 p-4 rounded">
        <legend className={labelClass}>
          Rates (Leave blank if not applicable)
        </legend>

        <div className="flex flex-col gap-4 sm:flex-row">
          {RATES.map(([key, label]) => (
            <div key={key} className="flex items-center flex-1">
              <label htmlFor={`${key}_rate`} className="mr-2">
                {label}
              </label>
              <input
                type="number"
                id={`${key}_rate`}
                name={`${key}_rate`}
                min={0}
                className={inputClass}
                defaultValue={property.rates?.[key] ?? ""}
              />
            </div>
          ))}
        </div>
      </fieldset>

      {/* Seller Information */}
      <div className="mb-4">
        <label htmlFor="seller_name" className={labelClass}>
          Seller Name
        </label>
        <input
          type="text"
          id="seller_name"
          name="seller_name"
          className={inputClass}
          placeholder="Name"
          defaultValue={property.seller_info?.name ?? ""}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="seller_email" className={labelClass}>
          Seller Email
        </label>
        <input
          type="email"
          id="seller_email"
          name="seller_email"
          className={inputClass}
          placeholder="Email address"
          defaultValue={property.seller_info?.email ?? ""}
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="seller_phone" className={labelClass}>
          Seller Phone
        </label>
        <input
          type="tel"
          id="seller_phone"
          name="seller_phone"
          className={inputClass}
          placeholder="Phone"
          defaultValue={property.seller_info?.phone ?? ""}
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
      >
        Update Property
      </button>
    </form>
  );
};

export default PropertyEditForm;