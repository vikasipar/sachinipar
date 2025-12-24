import Image from "next/image";
import SectionTitle from "../atoms/SectionTitle";
import Compititions from "./Competitions";
import SectionHeading from "../atoms/SectionHeading";
import ArrowedPart from "../atoms/ArrowedPart";

export default function Experience() {
  return (
    <section className="min-h-screen w-full flex flex-col gap-7 relative px-6 md:px-10">
      <SectionTitle title="Work experience" />
      <Image
        className="dark:invert md:w-2/5 hidden md:inline-flex md:absolute md:right-14 md:top-20"
        src="https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735381/team_wm8lde.jpg"
        alt="Sachin Ipar Working"
        width={630}
        height={800}
        priority
      />
      <div className="md:my-36">
        <div className="flex flex-col gap-y-2 md:gap-y-8">
          <SectionHeading heading="Electronics & Programming Member" />
          <ArrowedPart from="Team Robotics, SKNCOE" to="Aug 2024 - Present" />
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-around">
        <Image
          className="dark:invert md:w-[22%]"
          src="https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735381/work_u2sxfa.jpg"
          alt="Sachin Ipar Image"
          width={630}
          height={800}
          priority
        />
        <div className="flex flex-col gap-4 md:gap-20">
          <p className="flex twxt-xs md:text-base text-black/70 flex-col gap-y-4 max-w-2xl mt-4 md:-mt-14">
            <span>
              Collaborated on designing, building, and programming robots for
              national-level competitions like Robotex India, COEP MindSpark,
              AISSMS Alacrity, BVPCOE TechFest, and Sinhgad Techtonic.
            </span>
            <span>
              Responsible for Arduino programming, hardware integration, and PCB
              design.
            </span>
          </p>
          <Compititions />
        </div>
      </div>
    </section>
  );
}
