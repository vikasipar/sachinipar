import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex flex-col justify-center items-center -space-y-5 text-lg md:text-xl z-50"
    >
      <span className="font-sip">Sachin</span>
      <span className="font-caveat text-brand text-xl md:text-2xl">Ipar</span>
    </Link>
  );
}
