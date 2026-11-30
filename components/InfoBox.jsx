import React from 'react'

const InfoBox = ({heading, backgroundColor="bg-gray-100", textColor="text-gray-800", buttonInfo, children}) => {
  return (
    <div className="bg-gray-100 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800">For Renters</h2>
            <p className="mt-2 mb-4 text-gray-600">
              Find your dream rental property. Bookmark properties and contact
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
  )
}

export default InfoBox