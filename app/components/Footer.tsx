import Image from "next/image";

const navLinks = [
  { label: "O kancelarii", href: "#o-kancelarii" },
  { label: "Zakres usług", href: "#zakres-uslug" },
  { label: "Dlaczego my?", href: "#dlaczego-my" },
  { label: "Opinie", href: "#opinie" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a111c] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Image
              src="/logo-with-name.png"
              alt="Marzena Stanikowska Radca Prawny"
              width={180}
              height={48}
              className="h-10 w-auto object-contain"
            />
            <p className="text-[#8ca3bc] text-sm leading-relaxed">
              Profesjonalna obsługa prawna z wieloletnim doświadczeniem.
              Działamy z pełnym zaangażowaniem dla każdego Klienta.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-[#c9a84c] mb-5">
              Nawigacja
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#8ca3bc] text-sm hover:text-[#c9a84c] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-[#c9a84c] mb-5">
              Kontakt
            </h4>
            <ul className="flex flex-col gap-3 text-[#8ca3bc] text-sm">
              <li>
                <a href="tel:+48000000000" className="hover:text-[#c9a84c] transition-colors">
                  +48 000 000 000
                </a>
              </li>
              <li>
                <a href="mailto:kontakt@kancelaria-ms.pl" className="hover:text-[#c9a84c] transition-colors">
                  kontakt@kancelaria-ms.pl
                </a>
              </li>
              <li className="leading-relaxed">
                ul. Przykładowa 1/2<br />
                00-000 Miasto
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#4a6580] text-xs">
          <p>
            &copy; {new Date().getFullYear()} Kancelaria Radcy Prawnego Marzena Stanikowska. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-[#c9a84c] transition-colors">Polityka prywatności</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
