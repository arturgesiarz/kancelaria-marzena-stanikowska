import Image from "next/image";

export default function About() {
  return (
    <section id="o-kancelarii" className="py-24 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-3">
              Poznaj kancelarię
            </p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-[#0d1a2a] leading-tight mb-6">
              Radca Prawny
              <br />
              <span className="text-[#c9a84c]">Marzena Stanikowska</span>
            </h2>
            <div className="space-y-4 text-[#4a5568] leading-relaxed text-base">
              <p>
                Kancelaria Radcy Prawnego Marzeny Stanikowskiej świadczy
                kompleksową pomoc prawną dla osób fizycznych oraz
                przedsiębiorców. Wieloletnie doświadczenie zawodowe pozwala na
                skuteczne prowadzenie spraw z różnych dziedzin prawa.
              </p>
              <p>
                Każda sprawa traktowana jest z najwyższą starannością i pełnym
                zaangażowaniem – dbamy o to, aby każdy Klient otrzymał
                indywidualną opiekę prawną dopasowaną do jego potrzeb
                i sytuacji.
              </p>
              <p>
                Stawiamy na transparentność, rzetelność oraz bliski kontakt
                z Klientem na każdym etapie postępowania.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#c9a84c]/15 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#0d1a2a]">Licencjonowany radca prawny</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#c9a84c]/15 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-[#0d1a2a]">Ponad 10 lat doświadczenia</span>
              </div>
            </div>
          </div>

          {/* Logo emblem */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-[#c9a84c]/10 rounded-full blur-3xl scale-110" />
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
