import React from "react";
import Image from "next/image";

const HeaderImage = ({ property }) => {
  // Safe check using optional chaining and fallback
  const imageUrl = property?.Image?.[0] || property?.images?.[0] || property?.image?.[0];

  if (!imageUrl) return null; // Or render a placeholder

  return (
    <section>
      <div className="container-xl m-auto">
        <div className="grid grid-cols-1">
          <Image
            src={imageUrl}
            alt={property?.name || "Property image"}
            className="object-cover h-[400px] w-full"
            sizes="100vw"
            width={0}
            height={0}
          />
        </div>
      </div>
    </section>
  );
};

export default HeaderImage;