// Single source for the destinations shown in the header, footer and homepage.
// Namibia leads everywhere: it is Suntrail's home and main destination.
export const siteDestinations = [
  {
    key: "namibia",
    href: "/destination/namibie",
    image: "/assets/images/destination/namibia/Damaraland.jpg",
  },
  {
    key: "botswana",
    href: "/destination/botswana",
    image: "/assets/images/destination/botswana/chobe.jpg",
  },
  {
    key: "zimbabwe",
    href: "/destination/zimbabwe",
    image: "/assets/images/destination/zimbabwe/victoria-falls.jpg",
  },
  {
    key: "zambia",
    href: "/destination/zambie",
    image: "/assets/images/destination/zambia/south-luangwa.jpg",
  },
  {
    key: "uganda",
    href: "/destination/ouganda",
    image: "/assets/images/destination/ouganda/gorille-de-montagne.jpg",
  },
  {
    key: "mozambique",
    href: "/destination/mozambique",
    image: "/assets/images/destination/mozambique/bazaruto.jpg",
  },
] as const;

export type SiteDestinationKey = (typeof siteDestinations)[number]["key"];

export const birdingToursHref = {
  pathname: "/circuits",
  query: { birding: "1" },
} as const;

export const contactDetails = {
  email: "info@suntrailts.com",
  phoneLabel: "+264 81 326 6654",
  whatsapp: "https://wa.me/264813266654",
  facebook: "https://www.facebook.com/suntrailtours",
  linkedin: "https://www.linkedin.com/company/suntrailtours",
  youtube: "https://www.youtube.com/@suntrailtours",
};
