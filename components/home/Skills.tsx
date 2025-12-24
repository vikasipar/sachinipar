import SectionTitle from "../atoms/SectionTitle";

interface Skill {
  category: string;
  tags: string[];
}

export default function Skills() {
  const skills: Skill[] = [
    {
      category: "Microcontrollers",
      tags: ["Arduino", "Raspberry Pi Pico", "8051", "PIC", "ESP32"],
    },
    {
      category: "Tools",
      tags: [
        "ROS2",
        "Ubuntu/Linux",
        "Autodesk Eagle",
        "KiCad",
        "Wokwi",
        "Tinkercad",
        "Keil Microvision",
        "Cisco Packet Tracer",
      ],
    },
    {
      category: "Sensors",
      tags: ["Ultrasonic", "TOF", "IR", "Cytron LSA08", "Gyroscope"],
    },
    {
      category: "Motor Drivers",
      tags: ["L298N", "L293D", "TB6612FNG", "DRV8833"],
    },
    {
      category: "Protocols",
      tags: ["UART", "I2C", "SPI", "TCP/IP"],
    },
    {
      category: "Programming",
      tags: ["Python", "C++", "C", "HTML", "CSS"],
    },
  ];
  return (
    <section className="min-h-fit w-full flex flex-col gap-7 px-6 md:px-10">
      <SectionTitle title="Tech stack" />
      <div className="text-sm md:text-2xl flex flex-col gap-2 md:gap-7">
        {skills.map((item) => (
          <div key={item.category} className="">
            <span className="text-black/50 font-light text-xs md:text-sm">
              {item.category}:
            </span>
            <div className="flex flex-wrap gap-x-1 md:gap-2">
              {item.tags.map((skill, index) => (
                <span key={skill} className="flex gap-2">
                  <span>{skill}</span>
                  <span
                    className={`${
                      index >= item.tags.length - 1 ? "hidden" : "inline-flex"
                    }`}
                  >
                    ·
                  </span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
