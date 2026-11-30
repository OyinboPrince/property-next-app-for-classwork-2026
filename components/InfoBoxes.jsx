import React from 'react';
import Link from 'next/link'; // Imported for client-side routing navigation

const InfoBoxes = () => {
  return (
    <section>
      {/* Fixed the container typo for proper layout tracking */}
      <div className="container lg:container m-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg">
          
          {/* Renters Info Box */}
          <div className="bg-gray-100 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800">For Renters</h2>
            <p className="mt-2 mb-4 text-black">
              Find your dream rental property. Bookmark properties and <br /> contact
              owners.
            </p>
            {/* Changed <a> to Next.js <Link> for instant loading */}
            <Link
              href="/properties"
              className="inline-block bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-700 transition duration-200"
            >
              Browse Properties
            </Link>
          </div>

          {/* Property Owners Info Box */}
          <div className="bg-blue-100 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800">For Property Owners</h2>
            <p className="mt-2 mb-4 text-black">
              List your properties and reach potential tenants. Rent as an <br />
              airbnb or long term.
            </p>
            {/* Changed <a> to Next.js <Link> */}
            <Link
              href="/add-property"
              className="inline-block bg-blue-500 text-white rounded-lg px-4 py-2 hover:bg-blue-600 transition duration-200"
            >
              Add Property
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InfoBoxes;