"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import SectionTitle from "../atoms/SectionTitle";
import Magnetic from "../animation/Magnetic";
import SectionHeading from "../atoms/SectionHeading";
import ArrowedPart from "../atoms/ArrowedPart";

interface Project {
  title: string;
  team: string;
  year: string;
  description: string[];
  tools: string[];
  image: string;
}
export default function Projects() {
  const projects: Project[] = [
    {
      title: "Autonomous line following bot",
      team: "Team Robotics, SKNCOE",
      year: "2025",
      description: [
        "Designed a line-following bot powered by Arduino Nano.",
        "Controlled movement with an L298N motor driver and N20 motors.",
        "Optimized curve detection with PID control.",
      ],
      tools: ["Arduino", "L298N", "PID", "Python"],
      image:
        "https://res.cloudinary.com/dwvgozbnd/image/upload/v1765874545/line_uol2v5.jpg",
    },
    {
      title: "Autonomous maze solver bot",
      team: "Team Robotics, SKNCOE",
      year: "2025",
      description: [
        "Developed a maze-solving robot using TOF sensors and Arduino Nano.",
        "Used the TB6612FNG motor driver for smooth and responsive motor control.",
        "Implemented logic using PID algorithms for path and obstacle handling.",
      ],
      tools: ["Arduino", "TOF Sensors", "TB6612FNG"],
      image:
        "https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735379/maze_nzwnaa.png",
    },
    {
      title: "Quiet room monitor system",
      team: "Team Robotics, SKNCOE",
      year: "2025",
      description: [
        "Built a classroom noise monitor using the KY-038 sensor.",
        "Implemented real-time noise detection on Arduino Uno, activating a noise alert.",
        "Automated noise control for focused learning.",
      ],
      tools: ["Arduino Uno", "Sound Detection", "Embedded Control"],
      image:
        "https://res.cloudinary.com/dwvgozbnd/image/upload/v1765735377/monitor_k9vlf6.png",
    },
  ];
  const imgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;

    // Set initial state
    gsap.set(el, { y: 80, opacity: 0 });

    // Animate when hovered (using GSAP context for cleanup)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.to(el, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
      });

      // group hover trigger
      const parent = el.closest(".group");
      if (parent) {
        parent.addEventListener("mouseenter", () => tl.play());
        parent.addEventListener("mouseleave", () => tl.reverse());
      }

      return () => {
        if (parent) {
          parent.removeEventListener("mouseenter", () => tl.play());
          parent.removeEventListener("mouseleave", () => tl.reverse());
        }
      };
    }, imgRef);

    return () => ctx.revert();
  }, []);
  return (
    <section
      id="work"
      className="min-h-screen w-full flex flex-col gap-7 relative px-6 md:px-10"
    >
      <SectionTitle title="Selected work" />
      <div className="flex flex-col gap-14 md:gap-36 leading-[3.6rem] tracking-normal md:mt-20">
        {projects.map((proj, index) => (
          <div key={proj.title} className="grid md:grid-cols-2 gap-6 relative">
            {/* Left Section */}
            <div className="group space-y-2 md:space-y-8">
              <div
                ref={imgRef}
                className="hidden group-hover:block absolute w-1/2"
              >
                <Magnetic>
                  <Image
                    src={proj.image}
                    alt="Team Robotics Image"
                    width={300}
                    height={300}
                    className="w-[40%] mx-auto"
                  />
                </Magnetic>
              </div>
              <SectionHeading heading={proj.title} />
              <ArrowedPart from={proj.team} to={proj.year} />
            </div>

            <Image
              className="dark:invert w-[90%] block md:hidden"
              src={proj.image}
              alt="Sachin Ipar Working"
              width={630}
              height={800}
              priority
            />

            {/* Right Section */}
            <div className="flex flex-col gap-4 md:gap-10 relative">
              <span className="hidden md:absolute md:right-0 md:-mt-10 text-xl text-darkmood/50 font-light">
                0{index + 1}
              </span>
              <ul className="list-disc list-inside text-sm md:text-base flex flex-col gap-1 md:gap-2 mt-4 text-black/70">
                {proj.description.map((desc, index) => (
                  <li key={`desc-${index}`}>{desc}</li>
                ))}
              </ul>
              <div className="text-sm md:text-base font-light text-black/70">
                <span className="font-normal mr-2">Tools:</span>
                {proj.tools.map((tool, index) => (
                  <span key={`tool-${index}`} className="mx-0.5 md:mx-1">
                    {tool},
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
