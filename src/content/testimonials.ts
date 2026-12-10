export type Testimonial = {
  id: string;
  name?: string;
  quote?: string;
  location?: string;
  project?: string;
};

// Quotes and bylines from the original Shutter 2000 homepage.
export const testimonials: readonly Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Thimira Nirasha",
    quote: "Great job delivered within one week of time and providing quality product , cost effective than other companies . Highly recommend",
  },
  {
    id: "testimonial-2",
    name: "Nuwan Kumara",
    quote: "Exceptional service provided by Mr Wasantha and team lead by Mahesh. high quality products and customer loyalty is very high which cannot expect from some other local companies. price also less than compared to competitors.",
  },
  {
    id: "testimonial-3",
    name: "Haritha Gunathunga",
    quote: "Perfect fit and quality product . Opens and closes smoothly with no noise . Excellent customer service. Highly recommended !",
  },
  {
    id: "testimonial-4",
    name: "Gihan Fernando",
    quote: "We purchased a roller gate for our new house in Piliyandala. we received exceptional customer service from Mr.Wasantha who is the owner of shanthi plastic, which is the parent company of SHUTTER 2000 PLUS. The quote was very competitive everything was delivered on time as promised.",
  },
  {
    id: "testimonial-5",
    name: "Rashmi Harishchandra",
    quote: "Within a day completed the job. Superb service by Mr Kumara and the team.. 100% recommended",
  },
  {
    id: "testimonial-6",
    name: "Amal Kolinda",
    quote: "Excellent service from the initial sales visit by the owner him self Mr Wasantha to the installation. Easy, very helpful & professional staff. Would highly recommend.",
  },
];

export const testimonialQuote = {
  eyebrow: "New project enquiries",
  title: "Planning your",
  titleEmphasis: "own project?",
  description: "Whether you’re replacing an existing door or planning a new build, tell us what you want the door, shutter, or gate to do. We can help you narrow down the options before a quote.",
  label: "Get a project quote",
};
