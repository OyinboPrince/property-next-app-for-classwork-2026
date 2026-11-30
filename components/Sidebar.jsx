import BookmarkButton from "@/components/BookmarkButton";
import SharedButton from "@/components/SharedButton";
import PropertyContactForm from "@/components/PropertyContactForm";
import { getSessionUser } from "@/utils/getSessionUser";
import { addMessage } from "@/app/actions/addMessage";

const Sidebar = async ({ property }) => {
  // Pre-fill the contact form for signed-in users
  const sessionUser = await getSessionUser();

  return (
    <aside className="lg:col-span-1 lg:sticky lg:top-6 self-start space-y-4">
      {/* BOOKMARK PROPERTY */}
      <BookmarkButton property={property} />

      {/* SHARE PROPERTY */}
      <SharedButton property={property} />

      {/* CONTACT PROPERTY OWNER */}
      <PropertyContactForm
        propertyId={String(property._id)}
        propertyName={property.name || "this property"}
        sellerName={property.seller_info?.name || "the property owner"}
        userName={sessionUser?.user?.name || ""}
        userEmail={sessionUser?.user?.email || ""}
      />
    </aside>
  );
};

export default Sidebar;