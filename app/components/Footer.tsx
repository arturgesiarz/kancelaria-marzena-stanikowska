import LogoBrand from "./ui/LogoBrand";
import { contact, company, navLinks } from "@/app/lib/siteConfig";
import { content } from "@/app/lib/content";

const { footer } = content;

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-[2fr_1fr_1.5fr] gap-12">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-5">
            <div className="flex items-center gap-3">
              <LogoBrand />
            </div>
            <p className="text-[#8ca3bc] text-sm leading-relaxed max-w-xs text-center md:text-left">
              {footer.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-sm font-bold tracking-widest uppercase text-gold-500 mb-5">
              {footer.navHeading}
            </h4>
            <ul className="flex flex-col items-center md:items-start gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#8ca3bc] text-sm hover:text-gold-500 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-sm font-bold tracking-widest uppercase text-gold-500 mb-5">
              {footer.contactHeading}
            </h4>
            <ul className="flex flex-col items-center md:items-start gap-3 text-[#8ca3bc] text-sm">
              <li>
                <a href={contact.phoneHref} className="hover:text-gold-500 transition-colors">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={contact.emailHref} className="hover:text-gold-500 transition-colors">
                  {contact.email}
                </a>
              </li>
              <li className="leading-relaxed text-center md:text-left">
                <a
                  href={contact.address.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-500 transition-colors"
                >
                  {contact.address.street}<br />
                  {contact.address.city}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#4a6580] text-xs">
          <p>
            &copy; {new Date().getFullYear()} {company.fullName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
