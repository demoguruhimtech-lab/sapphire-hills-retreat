import { createFileRoute } from "@tanstack/react-router";

import { HotelSapphireInn } from "@/components/hotel-sapphire-inn";

const hotelStructuredData = {
  "@context": "https://schema.org",
  "@type": ["Hotel", "LocalBusiness"],
  name: "Hotel Sapphire Inn",
  description:
    "A 3-star hilltop hotel in Mehragaon Hills, Bhagtpura, Bhimtal, with comfortable rooms, private balcony options, wooden cottages, and access to the Kumaon hills.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mehragaon Hills, Bhagtpura",
    addressLocality: "Bhimtal",
    addressRegion: "Uttarakhand",
    postalCode: "263136",
    addressCountry: "IN",
  },
  telephone: "+91 97198 93001",
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+91 81919 00102", contactType: "hotel reception" },
    { "@type": "ContactPoint", telephone: "+91 98104 44169", contactType: "hotel reception" },
    { "@type": "ContactPoint", telephone: "+91 95577 17341", contactType: "hotel reception" },
  ],
  category: "3-star hilltop hotel",
  starRating: { "@type": "Rating", ratingValue: "3" },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.365353650323787,
    longitude: 79.54007031078525,
  },
};

export const Route = createFileRoute("/")({
  component: HotelSapphireInn,
  head: () => ({
    meta: [
      { title: "Hotel Sapphire Inn Bhimtal | Valley View Hotel Near Kainchi Dham" },
      {
        name: "description",
        content:
          "Discover Hotel Sapphire Inn in Bhimtal, Uttarakhand. Enjoy panoramic valley views, private balconies, wooden cottages, comfortable rooms, and convenient access to Kainchi Dham.",
      },
      {
        property: "og:title",
        content: "Hotel Sapphire Inn Bhimtal | Valley View Hotel Near Kainchi Dham",
      },
      {
        property: "og:description",
        content:
          "Enjoy panoramic Kumaon valley surroundings, comfortable rooms, private balcony options, and wooden cottages in Bhimtal, Uttarakhand.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(hotelStructuredData),
      },
    ],
  }),
});
