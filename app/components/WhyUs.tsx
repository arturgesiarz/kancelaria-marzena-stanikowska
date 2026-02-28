const features = [
  {
    title: "Indywidualne podejście",
    description:
      "Każda sprawa traktowana jest z najwyższą starannością. Dostosowujemy strategię do konkretnych potrzeb Klienta.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    title: "Pełna dyskrecja",
    description:
      "Gwarantujemy zachowanie tajemnicy zawodowej i ochronę wszelkich danych powierzonych przez Klientów.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "Wieloletnie doświadczenie",
    description:
      "Ponad 10 lat praktyki prawniczej to gwarancja wiedzy i skuteczności w prowadzeniu spraw różnej kategorii.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: "Stały kontakt",
    description:
      "Zapewniamy regularny kontakt i informowanie Klienta o przebiegu sprawy. Jesteśmy dostępni gdy potrzebujesz.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    title: "Skuteczność działania",
    description:
      "Wysoki wskaźnik wygranych spraw i pozytywnych rozstrzygnięć potwierdza naszą skuteczność procesową.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Jasne warunki współpracy",
    description:
      "Transparentne zasady wynagrodzenia bez ukrytych kosztów. Warunki ustalamy przed przystąpieniem do sprawy.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
];

export default function WhyUs() {
  return (
    <section id="dlaczego-my" className="py-24 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-16">
          <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-3">
            Nasze atuty
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#0d1a2a] mb-4">
            Dlaczego warto wybrać naszą kancelarię?
          </h2>
          <p className="text-[#4a5568] max-w-xl leading-relaxed">
            Łączymy profesjonalizm z ludzkim podejściem – zapewniamy wsparcie
            prawne na najwyższym poziomie, dbając o dobro każdego Klienta.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-xl p-6 border border-[#e8e4d9] hover:border-[#c9a84c]/40 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-[#c9a84c]/10 flex items-center justify-center text-[#c9a84c] mb-4 group-hover:bg-[#c9a84c] group-hover:text-white transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-base font-bold text-[#0d1a2a] mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-[#4a5568] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
