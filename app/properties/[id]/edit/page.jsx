import PropertyEditForm from "@/components/PropertyEditForm";
import Property from "@/models/Property";
import connectDB from "@/config/db";
import { convertToSerilizableObject } from "@/utils/convertToObject";

const PropertyEditPage = async ({ params }) => {
  await connectDB();

  // 1. Await params before using params.id
  const { id } = await params;

  const propertyDoc = await Property.findById(id).lean();
  const property = convertToSerilizableObject(propertyDoc);

  if (!property) {
    return (
      // 2. Fixed typo: text-2xl instead of text-2x1
      <h1 className="text-center text-2xl font-bold mt-10">
        Property Not Found
      </h1>
    );
  }

  return (
    <section className="bg-blue-50">
      <div className="container m-auto max-w-2xl py-24">
        <div className="bg-white px-6 py-8 mb-4 shadow-md rounded-md border m-4 md:m-0">
          {/* 3. Pass property as a prop */}
          <PropertyEditForm property={property} />
        </div>
      </div>
    </section>
  );
};

export default PropertyEditPage;