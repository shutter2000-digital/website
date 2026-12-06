type EnquiryField = {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea";
  required?: boolean;
};

export const contactContent = {
  title: "Contact Us",
  summary: "Talk to us about roller doors, shutters, gates, or repairs.",
  details: [
    { label: "Address", value: "Company address pending verification." },
    { label: "Phone", value: "Phone number pending verification." },
    { label: "E-mail", value: "E-mail address pending verification." },
  ],
  formStatus: "Message submission is disabled in this preview.",
  showroom: {
    title: "Visit our showroom",
    address: "Showroom address pending verification.",
    map: "Showroom map placeholder",
  },
};

export const enquiryFields: readonly EnquiryField[] = [
  { id: "name", label: "Name", type: "text", required: true },
  { id: "email", label: "E-mail", type: "email", required: true },
  { id: "phone", label: "Phone Number", type: "tel" },
  { id: "subject", label: "Subject", type: "text", required: true },
  { id: "message", label: "Message", type: "textarea" },
];
