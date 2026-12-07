export type Testimonial = {
  id: string;
  name?: string;
  quote?: string;
  location?: string;
  project?: string;
};

export const testimonials: readonly Testimonial[] = Array.from(
  { length: 6 },
  (_, index) => ({ id: `testimonial-${index + 1}` }),
);
