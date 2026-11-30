"use client";

import {
  FacebookShareButton,
  XShareButton,
  WhatsappShareButton,
  EmailShareButton,
  TelegramShareButton,
  FacebookIcon,
  XIcon,
  WhatsappIcon,
  EmailIcon,
  TelegramIcon,
} from "react-share";

const ShareButtons = ({ property }) => {
  const shareUrl = `${process.env.NEXT_PUBLIC_DOMAIN}/properties/${property._id}`;
  const typeTag = `${property.type.replace(/\s/g, "")}ForRent`;

  return (
    <>
      <h3 className="text-xl font-bold text-center pt-2">
        Share This Property
      </h3>

      <div className="flex gap-3 justify-center pb-5">
        <FacebookShareButton
          url={shareUrl}
          quote={property.name}
          hashtag={`#${typeTag}`}
        >
          <FacebookIcon size={40} round="true" />
        </FacebookShareButton>

        <XShareButton
          url={shareUrl}
          title={property.name}
          hashtags={[typeTag]}
        >
          <XIcon size={40} round="true" />
        </XShareButton> {/* <-- Added missing closing tag here */}

        <WhatsappShareButton
          url={shareUrl}
          title={property.name}
          separator=":: "
        >
          <WhatsappIcon size={40} round="true" />
        </WhatsappShareButton>

        <TelegramShareButton url={shareUrl} title={property.name}>
          <TelegramIcon size={40} round="true" />
        </TelegramShareButton>

        <EmailShareButton
          url={shareUrl}
          subject={property.name}
          body={`Check out this property listing: ${property.name}`}
        >
          <EmailIcon size={40} round="true" />
        </EmailShareButton>
      </div>
    </>
  );
};

export default ShareButtons;