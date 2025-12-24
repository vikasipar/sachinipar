import Link from "next/link";

export default function Signature() {
  return (
    <div className="mx-auto md:absolute md:bottom-6 md:right-6 group select-none">
      <div className="flex items-center gap-2 text-[10px] md:text-sm tracking-wide text-black/80">
        <span>Designed & Developed by</span>

        <span className="flex items-center gap-1 font-medium">
          <span
            className="
          inline-block font-vip text-amber-400
          transform transition-transform duration-700 ease-out
          group-hover:rotate-90
        "
          >
            I
          </span>

          <Link
            href="https://www.linkedin.com/in/vikas-ipar/"
            target="_blank"
            className="
          relative after:absolute after:left-0 after:-bottom-0.5
          after:h-px after:w-0 after:bg-black
          after:transition-all after:duration-300
          group-hover:after:w-full group-hover:text-brand
        "
          >
            vikip
          </Link>
        </span>
      </div>
    </div>
  );
}
