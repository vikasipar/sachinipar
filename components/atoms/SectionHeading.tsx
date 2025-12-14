export default function SectionHeading({ heading }: { heading: string }) {
  return (
    <h2 className="text-xl md:text-5xl tracking-tight leading-none max-w-lg">
      {heading}
    </h2>
  );
}
