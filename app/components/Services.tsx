import Image from "next/image";

const services = [
  {
    title: "Prawo karne",
    description:
      "Obrona w postępowaniach karnych i karnoskarbowych, reprezentacja pokrzywdzonych, sporządzanie środków zaskarżenia.",
    image: "/services.jpg",
  },
  {
    title: "Prawo cywilne",
    description:
      "Dochodzenie roszczeń majątkowych, sprawy odszkodowawcze, umowy, nieruchomości, postępowania egzekucyjne.",
    image: "/about.jpg",
  },
  {
    title: "Prawo rodzinne",
    description:
      "Sprawy rozwodowe, alimentacyjne, dotyczące władzy rodzicielskiej, podziału majątku i kontaktów z dziećmi.",
    image: "/services.jpg",
  },
  {
    title: "Prawo gospodarcze",
    description:
      "Obsługa prawna przedsiębiorców, zakładanie spółek, umowy handlowe, windykacja należności.",
    image: "/about.jpg",
  },
];

export default function Services() {
  return (
    <section id="zakres-uslug" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-3">
            Co oferujemy
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[#0d1a2a] mb-4">
            Zakres usług
          </h2>
          <p className="text-[#4a5568] max-w-xl mx-auto leading-relaxed">
            Oferujemy kompleksową pomoc prawną w wielu dziedzinach prawa,
            zapewniając profesjonalną obsługę na każdym etapie postępowania.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group flex gap-6 bg-[#faf9f6] rounded-xl p-6 border border-[#e8e4d9] hover:border-[#c9a84c]/40 hover:shadow-md transition-all duration-300"
            >
              {/* Image */}
              <div className="flex-shrink-0 w-28 h-28 rounded-lg overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={112}
                  height={112}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              {/* Text */}
              <div className="flex flex-col justify-center">
                <h3 className="text-lg font-bold text-[#0d1a2a] mb-2 group-hover:text-[#c9a84c] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-[#4a5568] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
