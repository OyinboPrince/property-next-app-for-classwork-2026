import addProperty from "@/app/actions/addProperty"

const PropertyAddForm = () => {
  return (
    <form action={addProperty}>
      {/* Property Type */}
      <h2 className="text-3xl font-semibold text-center mb-6">
        Add Property
      </h2>

      <div className="mb-4">
        <label
          htmlFor="type"
          className="block text-gray-700 font-bold mb-2"
        >
          Property Type
        </label>

        <select
          id="type"
          name="type"
          className="border rounded w-full py-2 px-3"
          required
        >
          <option value="Apartment">Apartment</option>
          <option value="Condo">Condo</option>
          <option value="House">House</option>
          <option value="Cabin Or Cottage">Cabin or Cottage</option>
          <option value="Room">Room</option>
          <option value="Studio">Studio</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Listing Name */}
      <div className="mb-4">
        <label
          htmlFor="name"
          className="block text-gray-700 font-bold mb-2"
        >
          Listing Name
        </label>

        <input
          type="text"
          id="name"
          name="name"
          className="border rounded w-full py-2 px-3"
          placeholder="e.g. Beautiful Apartment In Miami"
          required
        />
      </div>

      {/* Description */}
      <div className="mb-4">
        <label
          htmlFor="description"
          className="block text-gray-700 font-bold mb-2"
        >
          Description
        </label>

        <textarea
          id="description"
          name="description"
          className="border rounded w-full py-2 px-3"
          rows={4}
          placeholder="Add an optional description of your property"
        />
      </div>

      {/* Location */}
      <div className="mb-4 bg-blue-50 p-4 rounded">
        <label className="block text-gray-700 font-bold mb-2">
          Location
        </label>

        <input
          type="text"
          id="street"
          name="location.street"
          className="border rounded w-full py-2 px-3 mb-2"
          placeholder="Street"
        />

        <input
          type="text"
          id="city"
          name="location.city"
          className="border rounded w-full py-2 px-3 mb-2"
          placeholder="City"
          required
        />

        <input
          type="text"
          id="state"
          name="location.state"
          className="border rounded w-full py-2 px-3 mb-2"
          placeholder="State"
          required
        />

        <input
          type="text"
          id="zipcode"
          name="location.zipcode"
          className="border rounded w-full py-2 px-3"
          placeholder="Zipcode"
        />
      </div>

      {/* Property Details */}
      <div className="mb-4 flex flex-wrap -mx-2">
        <div className="w-full sm:w-1/3 px-2 mb-4 sm:mb-0">
          <label
            htmlFor="beds"
            className="block text-gray-700 font-bold mb-2"
          >
            Beds
          </label>

          <input
            type="number"
            id="beds"
            name="beds"
            className="border rounded w-full py-2 px-3"
            required
          />
        </div>

        <div className="w-full sm:w-1/3 px-2 mb-4 sm:mb-0">
          <label
            htmlFor="baths"
            className="block text-gray-700 font-bold mb-2"
          >
            Baths
          </label>

          <input
            type="number"
            id="baths"
            name="baths"
            className="border rounded w-full py-2 px-3"
            required
          />
        </div>

        <div className="w-full sm:w-1/3 px-2">
          <label
            htmlFor="square_feet"
            className="block text-gray-700 font-bold mb-2"
          >
            Square Feet
          </label>

          <input
            type="number"
            id="square_feet"
            name="square_feet"
            className="border rounded w-full py-2 px-3"
            required
          />
        </div>
      </div>

      {/* Amenities */}
      <div className="mb-4">
        <label className="block text-gray-700 font-bold mb-2">
          Amenities
        </label>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {[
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
          ].map(([id, label]) => (
            <div key={id}>
              <input
                type="checkbox"
                id={id}
                name="amenities"
                value={label}
                className="mr-2"
              />

              <label htmlFor={id}>{label}</label>
            </div>
          ))}
        </div>
      </div>

      {/* Rates */}
      <div className="mb-4 bg-blue-50 p-4 rounded">
        <label className="block text-gray-700 font-bold mb-2">
          Rates (Leave blank if not applicable)
        </label>

        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex items-center flex-1">
            <label htmlFor="weekly_rate" className="mr-2">
              Weekly
            </label>

            <input
              type="number"
              id="weekly_rate"
              name="rates.weekly"
              className="border rounded w-full py-2 px-3"
            />
          </div>

          <div className="flex items-center flex-1">
            <label htmlFor="monthly_rate" className="mr-2">
              Monthly
            </label>

            <input
              type="number"
              id="monthly_rate"
              name="rates.monthly"
              className="border rounded w-full py-2 px-3"
            />
          </div>

          <div className="flex items-center flex-1">
            <label htmlFor="nightly_rate" className="mr-2">
              Nightly
            </label>

            <input
              type="number"
              id="nightly_rate"
              name="rates.nightly"
              className="border rounded w-full py-2 px-3"
            />
          </div>
        </div>
      </div>

      {/* Seller Information */}
      <div className="mb-4">
        <label
          htmlFor="seller_name"
          className="block text-gray-700 font-bold mb-2"
        >
          Seller Name
        </label>

        <input
          type="text"
          id="seller_name"
          name="seller_info.name"
          className="border rounded w-full py-2 px-3"
          placeholder="Name"
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="seller_email"
          className="block text-gray-700 font-bold mb-2"
        >
          Seller Email
        </label>

        <input
          type="email"
          id="seller_email"
          name="seller_info.email"
          className="border rounded w-full py-2 px-3"
          placeholder="Email address"
          required
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="seller_phone"
          className="block text-gray-700 font-bold mb-2"
        >
          Seller Phone
        </label>

        <input
          type="tel"
          id="seller_phone"
          name="seller_info.phone"
          className="border rounded w-full py-2 px-3"
          placeholder="Phone"
        />
      </div>

      {/* Images */}
      <div className="mb-4">
        <label
          htmlFor="images"
          className="block text-gray-700 font-bold mb-2"
        >
          Images (Select up to 4 images)
        </label>

        <input
          type="file"
          id="images"
          name="images"
          className="border rounded w-full py-2 px-3"
          accept="image/*"
          multiple
        />
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Add Property
        </button>
      </div>
    </form>
  );
};

export default PropertyAddForm;