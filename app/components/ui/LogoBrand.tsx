import Image from "next/image";

export default function LogoBrand() {
  return (
    <>
      <Image
        src="/logo_mini-removebg-.png"
        alt="Marzena Stanikowska Radca Prawny"
        width={150}
        height={150}
        className="h-16 w-auto object-contain"
        priority
      />
      <div>
        <p className="text-gold-500 text-sm font-medium">Radca Prawny</p>
        <p className="text-gold-500 text-sm font-medium">Marzena Stanikowska</p>
      </div>
    </>
  );
}
