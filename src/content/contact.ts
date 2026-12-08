import footer from "./site-footer.json";

type EnquiryField = {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea";
  required?: boolean;
};

export const contactContent = {
  title: "Contact Us",
  summary: "Talk to us about roller doors, shutters, gates, or repairs.",
  company: footer.company,
  address: footer.address,
  officePhones: footer.officePhones,
  email: footer.email,
  formStatus: "Message submission is disabled in this preview.",
  showroom: {
    title: "Visit our showroom",
    address: footer.address.join(", "),
    map: {
      embedUrl: "https://www.google.com/maps?output=embed&q=6.8435863%2C79.8737727&z=17",
      directionsUrl: "https://maps.app.goo.gl/E6LVtLf1XK4nHvSb8",
    },
  },
};

export const enquiryFields: readonly EnquiryField[] = [
  { id: "name", label: "Name", type: "text", required: true },
  { id: "email", label: "E-mail", type: "email", required: true },
  { id: "phone", label: "Phone Number", type: "tel" },
  { id: "subject", label: "Subject", type: "text", required: true },
  { id: "message", label: "Message", type: "textarea" },
];
