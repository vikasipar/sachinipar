import Image from "next/image";

export default function Compititions() {
  const compitions = [
    "https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735375/robotex_a1cpgq.png",
    "https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735376/mindspark_rbkvbs.png",
    "https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735375/alacrity_vnk75j.png",
    "https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735379/techfest_wcj0j1.png",
    "https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735380/techtonic_bchfxw.png",
  ];
  return (
    <div className="w-full flex flex-wrap items-center justify-center md:justify-between my-2 gap-4">
      {compitions.map((compition, index) => (
        <Image
          key={index}
          src={compition}
          alt={`compition-${index + 1}`}
          width={100}
          height={100}
          className="w-19 md:w-24 h-auto md:m-4 inline-block"
        />
      ))}
    </div>
  );
}
