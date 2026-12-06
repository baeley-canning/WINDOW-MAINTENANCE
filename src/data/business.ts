// One source of truth for the business details in structured data.
// Hours and the Maps listing match the Google Business Profile.
export const SITE_URL = "https://windowmaintenance.co.nz";
export const GOOGLE_MAPS_URL = "https://maps.google.com/?cid=10152349271935254746";
export const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJbbdTHv9024ER2oBlld9j5Iw";
export const FACEBOOK_URL = "https://www.facebook.com/WindowMaintenanceNZ/";

export const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Window Maintenance",
  url: `${SITE_URL}/`,
  telephone: "+6421638205",
  email: "baeley@windowmaintenance.co.nz",
  image: `${SITE_URL}/img/og-cover.jpg`,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Wellington",
    addressRegion: "WGN",
    addressCountry: "NZ",
  },
  areaServed: ["Central Wellington", "Porirua", "Lower Hutt", "Upper Hutt", "Petone", "Kāpiti"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  hasMap: GOOGLE_MAPS_URL,
  sameAs: [FACEBOOK_URL, GOOGLE_MAPS_URL],
};
