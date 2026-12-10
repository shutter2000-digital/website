import footer from "./site-footer.json";

export const repairPhoneHref = `tel:${footer.hotline.replaceAll(" ", "")}`;

export const contactContent = {
  title: "Contact Us",
  summary: "Talk to us about roller doors, shutters, gates, or repairs.",
  introduction: "Shutter 2000 Plus supplies roller doors and roller shutters, including fire-resistant shutters, and offers retractable gates and door repair services.",
  company: footer.company,
  address: footer.address,
  officePhones: footer.officePhones,
  email: footer.email,
  showroom: {
    title: "Visit our showroom",
    address: footer.address.join(", "),
    mapsUrl: "https://www.google.com/maps/place/Roller+doors+-Shutter+2000+Plus+(Pvt)+Ltd/@6.8435863,79.8737727,17z/data=!3m1!4b1!4m6!3m5!1s0x3ae25b28944f1a8d:0x3af96304d737c34b!8m2!3d6.8435863!4d79.8737727!16s%2Fg%2F11cs01f_4z",
    mapEmbedUrl: "https://www.google.com/maps?q=6.8435863%2C79.8737727&z=17&output=embed",
  },
};
