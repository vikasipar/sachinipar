export default function SectionTitle({ title }: { title: string }) {
  return (
    <span className="tracking-tight group inline-flex items-center gap-2 w-fit text-brand font-medium text-xs md:text-base">
      <span className="group-hover:rotate-90 transition-transform duration-500">
        ✦
      </span>
      {title}
    </span>
  );
}
