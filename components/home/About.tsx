import Image from "next/image";
import SectionTitle from "../atoms/SectionTitle";

export default function About() {
  return (
    <section
      id="about"
      className="md:min-h-screen w-full flex flex-col gap-7 bg-zinc-50 p-6 md:p-10"
    >
      <SectionTitle title="About me" />
      <div className="grid grid-cols-1 md:grid-cols-2 md:items-start">
        <div className="order-2 md:order-1 text-base md:text-2xl max-w-5xl flex flex-col mt-6 md:mt-0 gap-7">
          <p>
            Hello! I'm Sachin, a third-year E&TC engineering student with a
            passion for robotics, embedded systems, and intelligent automation.
            My curiosity fuels my work — from designing PCB layouts to
            programming microcontrollers that bring machines to life.
          </p>
          <p>
            Currently, I'm exploring ROS2 (Robot Operating System) while gaining
            hands-on experience with sensors, drivers, and hardware control.
          </p>
        </div>
        <div className="order-1 md:order-2 px-20 flex flex-col items-center md:-mt-10 w-full">
          <div className="bg-white w-full md:w-[60%] p-1.5 md:p-5 pb-5 md:pb-12 z-0 shadow-sm md:shadow-md ml-20 md:ml-44 -mb-10 md:-mb-24">
            <Image
              className="dark:invert scale-x-[-1]"
              src="https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735378/sip1_ddeezy.png"
              alt="Sachin Ipar Image 1"
              width={630}
              height={800}
              priority
            />
          </div>
          <div className="bg-white w-full md:w-[60%] p-1.5 md:p-5 pb-5 md:pb-12 z-20 shadow-sm md:shadow-md -ml-20 md:-ml-44 -mt-10 md:-mt-24">
            <Image
              className="dark:invert"
              src="https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735378/sip2_wn2c7g.png"
              alt="Sachin Ipar Image 2"
              width={630}
              height={800}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
