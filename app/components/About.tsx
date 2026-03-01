import Image from "next/image";
import { content } from "@/app/lib/content";

const { about } = content;

const badgeIcons = [
  <path key="check" strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />,
  <path key="clock" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
];

export default function About() {
  return (
    <section id="o-kancelarii" className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-gold-500 text-sm font-semibold tracking-widest uppercase mb-3">
              {about.tagline}
            </p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-navy-900 leading-tight mb-6">
              {about.heading}
              <br />
              <span className="text-gold-500">{about.headingHighlight}</span>
            </h2>
            <div className="space-y-4 text-navy-900 leading-relaxed text-base">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-6">
              {about.badges.map((label, i) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-500/15 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      {badgeIcons[i]}
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-navy-900">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Logo emblem */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gold-500/10 rounded-full blur-3xl scale-110" />
              <Image
                src="/logo-full.png"
                alt="Kancelaria Marzena Stanikowska – herb"
                width={400}
                height={400}
                className="relative w-72 lg:w-96 h-auto object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
