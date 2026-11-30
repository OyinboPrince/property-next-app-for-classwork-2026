"use client";

import { useState } from "react";
import markMessageAsRead from "@/app/actions/markMessageAsRead";
import deleteMessage from "@/app/actions/deleteMessage";
import { toast } from "react-toastify";
import { useGlobalContext } from "@/GlobalContext";

const MessageCard = ({ message }) => {
  const [isRead, setIsRead] = useState(message.read);
  const [isDeleted, setIsDeleted] = useState(false);
  const [readLoading, setReadLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const { setUnreadCount } = useGlobalContext();

  const handleReadClick = async () => {
    if (readLoading || deleteLoading) return;

    try {
      setReadLoading(true);

      const result = await markMessageAsRead(message._id);

      if (!result?.success) {
        toast.error(result?.error || "Unable to update message.");
        return;
      }

      setIsRead(result.read);

      // result.read === true means the message just became read,
      // so the unread count goes down; otherwise it goes up.
      setUnreadCount((prevCount) =>
        result.read ? Math.max(0, prevCount - 1) : prevCount + 1,
      );

      toast.success(
        result.read ? "Message marked as read." : "Message marked as new.",
      );
    } catch (error) {
      console.error("Message update failed:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setReadLoading(false);
    }
  };

  const handleDeleteClick = async () => {
    if (readLoading || deleteLoading) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this message?",
    );

    if (!confirmed) return;

    try {
      setDeleteLoading(true);

      const result = await deleteMessage(message._id);

      if (!result?.success) {
        toast.error(result?.error || "Unable to delete message.");
        return;
      }

      setIsDeleted(true);

      // Only an unread message contributes to the badge count.
      setUnreadCount((prevCount) =>
        isRead ? prevCount : Math.max(0, prevCount - 1),
      );

      toast.success("Message deleted successfully.");
    } catch (error) {
      console.error("Message deletion failed:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setDeleteLoading(false);
    }
  };

  if (isDeleted) {
    return null;
  }

  return (
    <div
      className={`relative p-4 rounded-md shadow-md border ${
        isRead ? "bg-white border-gray-200" : "bg-blue-50 border-blue-400"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl">
          <span className="font-bold">Property Inquiry: </span>
          {message.property?.name || "Property no longer available"}
        </h2>

        {!isRead && (
          <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full">
            New
          </span>
        )}
      </div>

      <p className="text-gray-700">{message.body}</p>

      <ul className="mt-4 space-y-2">
        <li>
          <strong>Name:</strong>{" "}
          {message.sender?.username || message.name || "N/A"}
        </li>

        <li>
          <strong>Reply Email:</strong>{" "}
          <a
            href={`mailto:${message.email}`}
            className="text-blue-500 hover:underline"
          >
            {message.email || "N/A"}
          </a>
        </li>

        <li>
          <strong>Reply Phone:</strong>{" "}
          <a
            href={`tel:${message.phone}`}
            className="text-blue-500 hover:underline"
          >
            {message.phone || "N/A"}
          </a>
        </li>

        <li>
          <strong>Received:</strong>{" "}
          {message.createdAt
            ? new Date(message.createdAt).toLocaleString()
            : "N/A"}
        </li>
      </ul>

      <button
        type="button"
        onClick={handleReadClick}
        disabled={readLoading || deleteLoading}
        className={`mt-4 mr-3 text-white py-2 px-4 rounded-md transition ${
          readLoading || deleteLoading
            ? "bg-gray-400 cursor-not-allowed"
            : isRead
              ? "bg-orange-500 hover:bg-orange-600"
              : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        {readLoading ? "Updating..." : isRead ? "Mark As New" : "Mark As Read"}
      </button>

      <button
        type="button"
        onClick={handleDeleteClick}
        disabled={readLoading || deleteLoading}
        className={`mt-4 text-white py-2 px-4 rounded-md transition ${
          readLoading || deleteLoading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-red-500 hover:bg-red-600"
        }`}
      >
        {deleteLoading ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
};

export default MessageCard;
