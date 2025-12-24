import SectionTitle from "../atoms/SectionTitle";
import ButtonEffect from "../animation/ButtonEffect";
import Signature from "../atoms/Signature";

export default function Contact() {
  return (
    <section
      id="contact"
      className="h-fit md:min-h-[90vh] w-full flex flex-col  gap-7 bg-zinc-50 p-6 md:p-10 pb-4 relative"
    >
      <SectionTitle title="Get in touch" />
      <div className="tracking-normal flex flex-col gap-8 md:gap-10 items-start md:w-[80%] mx-auto my-auto">
        <p className="text-xl md:text-4xl text-lighter">
          Got an idea for a robot, automation project,
          <br className="hidden md:block" /> or embedded system?{" "}
        </p>
        <ButtonEffect text="Let's connect" variant="large" />
        <div className="flex gap-2 items-baseline text-base md:text-xl font-caveat">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>Available for internships</span>
        </div>
      </div>
      <div className="mt-10 md:mt-0">
      <Signature />
      </div>
    </section>
  );
}
