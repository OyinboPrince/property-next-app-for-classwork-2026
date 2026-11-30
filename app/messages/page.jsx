import connectDB from "@/config/db";
import Message from "@/models/Message";
import "@/models/Property";
import { convertToSerilizableObject } from "@/utils/convertToObject";
import { getSessionUser } from "@/utils/getSessionUser";
import MessageCard from "@/components/MessageCard";

const MessagePage = async () => {
  await connectDB();

  // Get logged-in user
  const sessionUser = await getSessionUser();

  if (!sessionUser?.userId) {
    return (
      <section className="bg-blue-50 min-h-screen">
        <div className="container m-auto py-24 max-w-6xl px-6">
          <div className="bg-white p-8 rounded-md shadow-md">
            <h1 className="text-2xl font-bold mb-4">Your Messages</h1>
            <p>Please log in to view your messages.</p>
          </div>
        </div>
      </section>
    );
  }

  const { userId } = sessionUser;

  // Fetch unread messages
  const unreadMessages = await Message.find({
    recipient: userId,
    read: false,
  })
    .sort({ createdAt: -1 })
    .populate("sender", "username")
    .populate("property", "name")
    .lean();

  // Fetch read messages
  const readMessages = await Message.find({
    recipient: userId,
    read: true,
  })
    .sort({ createdAt: -1 })
    .populate("sender", "username")
    .populate("property", "name")
    .lean();

  // Combine unread and read messages
  const messages = [...unreadMessages, ...readMessages].map((messageDoc) => {
    const message = convertToSerilizableObject(messageDoc);

    if (messageDoc.sender) {
      message.sender = convertToSerilizableObject(messageDoc.sender);
    }

    if (messageDoc.property) {
      message.property = convertToSerilizableObject(messageDoc.property);
    }

    return message;
  });

  return (
    <section className="bg-blue-50 min-h-screen">
      <div className="container m-auto py-24 max-w-6xl">
        <div className="bg-white px-6 py-8 mb-4 shadow-md rounded-md border m-4 md:m-0">
          <h1 className="text-3xl font-bold mb-4">Your Messages</h1>

          <div className="space-y-4">
            {messages.length === 0 ? (
              <p className="text-gray-600">You have no messages.</p>
            ) : (
              messages.map((message) => (
                <MessageCard key={message._id} message={message} />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessagePage;
