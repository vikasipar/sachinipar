import SectionTitle from "../atoms/SectionTitle";

interface Education {
  degree: string;
  school: string;
  graduation: string;
  grades: string;
}

export default function Education() {
  const educations: Education[] = [
    {
      degree: "B.E. in E&TC",
      school: "Sinhgad College, Pune",
      graduation: "2027",
      grades: "7.7 CGPA",
    },
    {
      degree: "HSC / 12th",
      school: "AC&S College, Nashik",
      graduation: "2023",
      grades: "73%",
    },
    {
      degree: "SSC / 10th",
      school: "New English School, Nashik",
      graduation: "2021",
      grades: "90%",
    },
  ];

  return (
    <section className="md:min-h-fit w-full flex flex-col gap-7 px-6 md:px-10">
      <SectionTitle title="Academic excellence" />
      <div className="relative flex flex-col w-fit md:max-w-6xl mx-auto">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-brand/70 -translate-x-1/2"></div>
        {educations.map((edu, index) => (
          <div
            key={`education-${edu.degree}`}
            className={`group relative flex ${
              index % 2 === 0 ? "flex-row" : "flex-row-reverse"
            } items-center justify-between h-32 md:h-44`}
          >
            <div
              className={`w-1/2 h-full text-xl md:text-5xl md:leading-[3.6rem] tracking-normal flex items-center ${
                index % 2 === 0 ? "justify-end pr-4 md:pr-10" : "justify-start pl-4 md:pl-10"
              }`}
            >
              {edu.graduation}
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 transform transition-transform duration-500 group-hover:rotate-90">
              <span className="text-darkmood">✦</span>
            </div>

            <div
              className={`w-1/2 text-lg font-light ${
                index % 2 === 0
                  ? "pl-6 flex flex-col items-start"
                  : "pr-6 flex flex-col items-end"
              }`}
            >
              <span className="text-nowrap text-xs md:text-2xl text-black/90">
                {edu.school}
              </span>
              <div className="flex gap-4 md:gap-10 mt-2 text-nowrap text-xs md:text-base font-medium">
                <span className="flex flex-col items-center">
                  <span className="text-[10px] md:text-xs font-light text-black/70">
                    Graduation
                  </span>
                  <span className="text-black/90">{edu.degree}</span>
                </span>
                <span className="flex flex-col items-center">
                  <span className="text-[10px] md:text-xs font-light text-black/70">
                    Grades
                  </span>
                  <span className="text-black/90">{edu.grades}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
