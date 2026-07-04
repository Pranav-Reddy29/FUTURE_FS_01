import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="relative py-24 px-[8vw] md:px-[10vw] lg:px-[15vw] bg-skills-gradient overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />

      {/* Heading */}
      <div className="text-center mb-20 relative z-10">
        <span className="inline-block px-5 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-[#a855f7] text-sm tracking-[0.25em] uppercase font-semibold">
          Education
        </span>

        <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
          Academic{" "}
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Journey
          </span>
        </h2>

        <p className="max-w-3xl mx-auto mt-6 text-gray-400 text-lg leading-8">
          My educational journey has helped me build a strong foundation in
          Computer Science, problem-solving, and software development while
          continuously learning modern technologies.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Center Line */}
        <div className="absolute left-5 md:left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-gradient-to-b from-purple-500 via-violet-500 to-cyan-400 rounded-full" />

        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative flex mb-20 ${
              index % 2 === 0 ? "md:justify-start" : "md:justify-end"
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-20">
              <div className="w-16 h-16 rounded-full border-4 border-[#8245ec] bg-white shadow-[0_0_25px_rgba(130,69,236,0.5)] overflow-hidden flex items-center justify-center">
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card */}
            <div
              className={`
                ml-16
                md:ml-0
                w-full
                md:w-[44%]
                rounded-3xl
                border
                border-white/10
                bg-gray-900/90
                backdrop-blur-xl
                p-6
                shadow-[0_20px_60px_rgba(130,69,236,0.25)]
                transition-all
                duration-500
                hover:-translate-y-2
                hover:shadow-[0_25px_80px_rgba(130,69,236,0.35)]
                ${
                  index % 2 === 0
                    ? "md:mr-auto md:pr-8"
                    : "md:ml-auto md:pl-8"
                }
              `}
            >
              {/* Header */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-white overflow-hidden flex-shrink-0">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
                    {edu.degree}
                  </h3>

                  <h4 className="text-[#c084fc] font-semibold mt-1">
                    {edu.school}
                  </h4>

                  <p className="text-gray-500 text-sm mt-1">
                    {edu.date}
                  </p>
                </div>
              </div>

              {/* Grade */}
              <div className="mt-5">
                <span className="inline-flex items-center rounded-full bg-[#8245ec]/20 border border-[#8245ec]/40 px-4 py-2 text-sm font-semibold text-purple-300">
                  Grade: {edu.grade}
                </span>
              </div>

              {/* Description */}
              <p className="mt-5 text-gray-400 leading-7">
                {edu.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;