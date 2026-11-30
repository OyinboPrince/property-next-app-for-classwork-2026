"use client";

import Link from "next/link";
import { FaExclamationCircle } from "react-icons/fa";

const ErrorPage = ({ error }) => {
  return (
    <section className="bg-blue-50 min-h-screen flex-grow">
      <div className="container mx-auto max-w-2xl py-24 px-4">
        <div className="bg-white px-6 py-24 mb-4 shadow-md rounded-md border">
          {/* Error Icon */}
          <div className="flex justify-center">
            <FaExclamationCircle className="text-8xl text-yellow-400" />
          </div>

          {/* Error Message */}
          <div className="text-center">
            <h1 className="text-black text-3xl font-bold mt-4 mb-2">
              Something went wrong
            </h1>

            <p className="text-gray-500 text-xl mb-10 break-words">
              {error?.message || "An unexpected error occurred."}
            </p>

            {/* Go Home */}
            <Link
              href="/"
              className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded transition"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ErrorPage;