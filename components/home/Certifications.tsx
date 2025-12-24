"use client";
import Image from "next/image";
import SectionTitle from "../atoms/SectionTitle";
import SectionHeading from "../atoms/SectionHeading";

interface Certification {
  title: string;
  issuedBy: string;
  year: string;
  z: number;
}

export default function Certifications() {
  const certifications: Certification[] = [
    {
      title: "ROS for beginners",
      issuedBy: "Udemy",
      year: "2025",
      z: 10,
    },
    {
      title: "TrailBlaze event coordinator",
      issuedBy: "Sinhgad Techtonic",
      year: "2024",
      z: 20,
    },
    {
      title: "Python programming for beginners",
      issuedBy: "Simplilearn",
      year: "2023",
      z: 30,
    },
  ];

  return (
    <section className="h-fit md:min-h-screen w-full flex flex-col gap-7 relative px-6 md:px-10">
      <SectionTitle title="Skill certifications" />
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="order-2 md:order-1 mt-4 md:mt-0">
          <div className="order-1 md:order-2 md:px-20 flex flex-col items-center w-full">
            <div className="bg-zinc-50 w-[90%] md:w-[90%] p-1 md:p-2 z-20 shadow-sm md:shadow-md -ml-20 md:-ml-44">
              <Image
                className="dark:invert"
                src="https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735379/techtonic_g4yqrb.jpg"
                alt="Techtonic Image"
                width={630}
                height={800}
                priority
              />
            </div>
            <div className="bg-zinc-50 w-[60%] p-1 md:p-2 z-0 shadow-sm md:shadow-md ml-28 md:ml-44 -mt-10 md:-mt-8">
              <Image
                className="dark:invert"
                src="https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735376/robotics_ibtaxb.jpg"
                alt="Robotics Image"
                width={630}
                height={800}
                priority
              />
            </div>
            <div className="bg-zinc-50 w-[80%] md:w-[80%] p-1 md:p-2 z-0 shadow-sm md:shadow-md ml-4 md:-ml-24 -mt-10 md:-mt-14">
              <Image
                className="dark:invert"
                src="https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735378/pfb_oxrsoe.jpg"
                alt="Python Image"
                width={630}
                height={800}
                priority
              />
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2 w-full flex flex-col gap-0 md:gap-20">
          {certifications.map((cert, i) => (
            <div key={i} className="md:h-fit my-6">
              <div className="flex flex-col items-start gap-2">
                <div className="font-light text-xs text-brand/50">0{i + 1}</div>
                <div className="w-full space-y-1">
                  <SectionHeading heading={cert.title} />
                  <p className="text-darkmood text-xl font-caveat font-light mb-2">
                    {cert.issuedBy}
                  </p>
                  <p className="text-sm font-light tracking-wider">
                    {cert.year}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
