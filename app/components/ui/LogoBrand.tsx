import Image from "next/image";

export default function LogoBrand() {
  return (
    <Image
      src="/logo-gold.svg"
      alt="Marzena Stanikowska – Kancelaria Radcy Prawnego"
      width={308}
      height={56}
      className="w-62 max-[359px]:w-56 sm:w-77 lg:w-64 xl:w-77 h-auto"
      priority
    />
  );
}
