import Image from "next/image";

export default function ArrowedPart({
  from,
  to,
}: {
  from: string;
  to: string;
}) {
  return (
    <div className="w-full md:max-w-lg overflow-hidden font-caveat text-darkmood text-xs md:text-xl grid grid-cols-3 items-center justify-between space-x-1 md:space-x-2 leading-none">
      <span className="text-nowrap">{from}</span>
      <Image
        src="https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735376/arrow_d0uyjy.png"
        alt="Arrow Image"
        width={200}
        height={50}
        className="w-[90%] mx-auto"
      />
      <span className="text-nowrap">{to}</span>
    </div>
  );
}
