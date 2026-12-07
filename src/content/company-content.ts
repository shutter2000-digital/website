export const companyLogo = {
  src: "/brand/shutter-2000-plus.png",
  alt: "Shutter 2000 Plus",
  width: 300,
  height: 68,
};

export const companyStatistics: readonly { label: string; value?: string }[] = [
  { label: "Projects completed" },
  { label: "Years of experience" },
  { label: "Satisfied clients" },
  { label: "Workers employed" },
];

export const aboutCompany = {
  summary: "Shutter 2000 Plus manufactures roller doors and shutters in Sri Lanka.",
  introduction: [
    "Explore roller doors, roller shutters, gates, and door accessories for homes and businesses.",
    "The company profile is pending approval.",
  ],
  sections: [
    { title: "Vision", text: "Vision statement pending approval." },
    { title: "Mission", text: "Mission statement pending approval." },
    { title: "Australian Technology", text: "Technology and supplier details pending verification." },
    { title: "What sets us apart?", text: "Details on door operation, hardware, and after-sales support are pending verification." },
  ],
} as const;

export const companyQuote = {
  title: "Get a quote",
  description: "Tell us what you need for your roller door, shutter, or gate project.",
  label: "Contact us",
};
