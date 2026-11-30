"use client";

import { useState, useEffect } from "react";
import { FaBookmark } from "react-icons/fa";
import { toast } from "react-toastify";
import { useSession } from "next-auth/react";
import bookmarkProperty from "@/app/actions/bookmarkProperty";
import checkBookmarkStatus from "@/app/actions/checkBookmarkStatus";

const BookmarkButton = ({ property }) => {
  const [isBookmarked, setIsBookmarked] = useState(true);
  const [loading, setLoading] = useState(true);

  const { data: session } = useSession();
  const userId = session?.user?.id;
  const propertyId = property._id.toString();

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    checkBookmarkStatus(propertyId)
      .then((res) => setIsBookmarked(res.isBookmarked))
      .catch(() => toast.error("Could not load bookmark status"))
      .finally(() => setLoading(false));
  }, [userId, propertyId, checkBookmarkStatus]);

  const handleClick = async () => {
    if (!userId) {
      toast.error("You need to be signed in to bookmark a listing");
      return;
    }

    try {
      const res = await bookmarkProperty(propertyId);
      setIsBookmarked(res.isBookmarked);
      toast.success(res.message);
    } catch (error) {
      toast.error("Something went wrong: " + error.message);
    }
  };

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <button
      onClick={handleClick}
      type="button"
      className={`w-full text-white font-bold py-3 px-4 rounded-full flex items-center justify-center transition duration-200 shadow-sm cursor-pointer ${
        isBookmarked
          ? "bg-red-500 hover:bg-red-600"
          : "bg-blue-500 hover:bg-blue-600"
      }`}
    >
      <FaBookmark className="mr-2" />
      {isBookmarked ? "Remove Bookmark" : "Bookmark Property"}
    </button>
  );
};

export default BookmarkButton;
