// One source of truth for the business details in structured data.
// Hours and the Maps listing match the Google Business Profile.
// Do not add aggregateRating or reviewCount unless they come from a real source.
export const SITE_URL = "https://windowmaintenance.co.nz";
export const GOOGLE_MAPS_URL = "https://maps.google.com/?cid=10152349271935254746";
export const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJbbdTHv9024ER2oBlld9j5Iw";
export const FACEBOOK_URL = "https://www.facebook.com/WindowMaintenanceNZ/";
export const BUSINESS_ID = `${SITE_URL}/#business`;

const areaPlace = (slug: string, name: string, locality: string) => ({
  "@type": "Place",
  "@id": `${SITE_URL}/areas/${slug}/#place`,
  name,
  url: `${SITE_URL}/areas/${slug}/`,
  address: {
    "@type": "PostalAddress",
    addressLocality: locality,
    addressRegion: "Wellington",
    addressCountry: "NZ",
  },
});

export const BUSINESS = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": BUSINESS_ID,
  name: "Window Maintenance",
  description:
    "Window Maintenance repairs single- and double-glazed aluminium windows and sliding doors across Wellington, Lower Hutt, Upper Hutt, Porirua, Petone, Tītahi Bay, Plimmerton and the Kāpiti Coast as far north as Paraparaumu.",
  url: `${SITE_URL}/`,
  telephone: "+6421638205",
  email: "baeley@windowmaintenance.co.nz",
  image: `${SITE_URL}/img/og-cover.jpg`,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  priceRange: "$$",
  currenciesAccepted: "NZD",
  identifier: {
    "@type": "PropertyValue",
    name: "NZBN",
    propertyID: "NZBN",
    value: "9429052805455",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Wellington",
    addressRegion: "Wellington",
    addressCountry: "NZ",
  },
  // Wellington locality published on the site. This is not a street address.
  geo: {
    "@type": "GeoCoordinates",
    latitude: -41.2924,
    longitude: 174.7787,
  },
  areaServed: [
    areaPlace("central-wellington", "Wellington", "Wellington"),
    areaPlace("lower-hutt", "Lower Hutt", "Lower Hutt"),
    areaPlace("upper-hutt", "Upper Hutt", "Upper Hutt"),
    areaPlace("porirua", "Porirua", "Porirua"),
    areaPlace("petone", "Petone", "Petone"),
    areaPlace("titahi-bay", "Tītahi Bay", "Tītahi Bay"),
    areaPlace("plimmerton", "Plimmerton", "Plimmerton"),
    areaPlace("kapiti", "Kāpiti Coast", "Kāpiti Coast"),
    areaPlace("paraparaumu", "Paraparaumu", "Paraparaumu"),
  ],
  knowsAbout: [
    "Aluminium window repairs",
    "Sliding door repairs",
    "Ranchslider repairs",
    "Mitre and sill resealing",
    "Aluminium joinery hardware",
    "Lock picking",
  ],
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
