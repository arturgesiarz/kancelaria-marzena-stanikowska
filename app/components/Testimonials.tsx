import { content } from "@/app/lib/content";
import TestimonialsSlider from "./ui/TestimonialsSlider";

const { testimonials: t } = content;

export default function Testimonials() {
  return (
    <section id="opinie" className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <p className="text-gold-500 text-sm font-semibold tracking-widest uppercase mb-3">
            {t.tagline}
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">
            {t.heading}
          </h2>
          <p className="text-[#8ca3bc] max-w-xl mx-auto leading-relaxed">
            {t.description}
          </p>
        </div>

        <TestimonialsSlider infinite />
      </div>
    </section>
  );
}
