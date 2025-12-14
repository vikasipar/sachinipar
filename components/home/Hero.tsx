import { FileHeart, Github, Linkedin, MapPin } from "lucide-react";
import Image from "next/image";
import ButtonEffect from "../animation/ButtonEffect";
import Link from "next/link";
import CopyMail from "../atoms/CopyMail";

export default function Hero() {
  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 min-h-screen w-full md:items-center md:justify-between bg-white dark:bg-black sm:items-start px-10">
      <div className="flex flex-col space-y-1 md:space-y-7 justify-center mt-5 md:mt-0 md:pb-20 text-sm md:text-xl h-full">
        <span className="text-black/70">Hey there. I'm</span>
        <h1 className="text-4xl md:text-6xl font-medium tracking-tight">
          Sachin Ipar
        </h1>
        <h2 className="text-left mt-1 md:mt-0 text-black/70">
          I build intelligent robotic systems by designing PCBs, programming
          microcontrollers, and working with
          <br className="hidden md:inline-block" /> ROS2 to turn ideas into
          real, autonomous machines.
        </h2>
        <div className="hidden md:block md:mt-10">
          <ButtonEffect text="Let's connect" />
        </div>
        <CopyMail />
      </div>
      <div className="flex flex-col md:justify-end h-fit md:h-full md:pb-20">
        <Image
          className="dark:invert"
          src="https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735379/sip_es3l2t.png"
          alt="Sachin Ipar Image"
          width={630}
          height={800}
          priority
        />
      </div>
      <div className="flex flex-col md:justify-end space-y-2 md:space-y-4 h-fit md:h-full md:pb-20">
        <div className="flex items-center justify-end md:justify-start gap-4 text-black/40 -mt-2 md:mt-0">
          <Link
            href="https://github.com/sachinipar"
            target="_blank"
            title="View GitHub Profile"
          >
            <Github className="text-brand" />
          </Link>{" "}
          |
          <Link
            href="https://www.linkedin.com/in/sachin-ipar"
            target="_blank"
            title="View LinkedIn Profile"
          >
            <Linkedin className="text-brand" />
          </Link>{" "}
          |
          <Link
            href="https://drive.google.com/file/d/1a52NlZRmD17WtDcVNNytQK5CqM4tZMKh/view?usp=sharing"
            target="_blank"
            title="View Resume/CV"
          >
            <FileHeart className="text-brand" />
          </Link>
        </div>
        <p className="text-sm md:text-xl text-black/70">
          A third-year Electronics & Telecomm. Engineering student.
        </p>
        <p className="flex items-center gap-2 text-xs md:text-sm text-black/70">
          <MapPin className="w-4" /> Pune, India
        </p>
        <span>
          <span className="h-2 w-2 bg-green-500 inline-block rounded-full mr-2 text-xs md:base"></span>
          Available for{" "}
          <span className="font-caveat text-xl md:text-2xl text-darkmood">
            internships
          </span>
          .
        </span>
        <div className="block md:hidden mt-6">
          <ButtonEffect text="Let's connect" />
        </div>
      </div>
    </main>
  );
}
