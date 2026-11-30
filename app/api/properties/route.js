import connectDB from "@/config/db";
import Property from "@/models/Property";

export const GET = async () => {
  try {
    await connectDB();

    const properties = await Property.find({}).lean();
    return new Response(JSON.stringify(properties), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ message: "Something went wrong" }), {
      status: 500,
    });
  }
};
