import { contact } from "@/app/lib/siteConfig";
import { content } from "@/app/lib/content";
import ContactForm from "./ui/ContactForm";

const { contact: c } = content;

export default function Contact() {
  return (
    <section id="kontakt" className="py-28 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-8 sm:px-10 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold-500 text-sm font-semibold tracking-widest uppercase mb-3">
            {c.tagline}
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-navy-900 mb-4">
            {c.heading}
          </h2>
          <p className="text-navy-900 max-w-xl mx-auto leading-relaxed">
            {c.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left – contact info */}
          <div className="lg:col-span-2 bg-navy-900 rounded-2xl p-8 text-white flex flex-col gap-8">
            <div>
              <h3 className="text-xl font-bold mb-6">{c.infoHeading}</h3>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[#8ca3bc] text-xs mb-1">{c.labels.phone}</p>
                    <a href={contact.phoneHref} className="text-white font-semibold hover:text-gold-500 transition-colors">
                      {contact.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[#8ca3bc] text-xs mb-1">{c.labels.email}</p>
                    <a href={contact.emailHref} className="text-white font-semibold hover:text-gold-500 transition-colors">
                      {contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[#8ca3bc] text-xs mb-1">{c.labels.address}</p>
                    <a
                      href={contact.address.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-semibold leading-relaxed hover:text-gold-500 transition-colors"
                    >
                      {contact.address.street}<br />
                      {contact.address.city}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-white/10">
              <p className="text-[#8ca3bc] text-xs mb-3">{c.labels.hours}</p>
              <p className="text-white text-sm">{contact.hours.weekdays}</p>
              <p className="text-white text-sm">{contact.hours.saturday}</p>
            </div>
          </div>

          {/* Right – form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
