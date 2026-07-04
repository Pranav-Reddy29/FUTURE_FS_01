import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-24 px-[8vw] md:px-[10vw] lg:px-[15vw] bg-skills-gradient overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />

      {/* Heading */}
      <div className="text-center mb-20 relative z-10">
        <span className="inline-block px-5 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-[#a855f7] text-sm tracking-[0.25em] uppercase font-semibold">
          Experience
        </span>

        <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
          Professional{" "}
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Journey
          </span>
        </h2>

        <p className="max-w-3xl mx-auto mt-6 text-gray-400 text-lg leading-8">
          My internship experiences and practical journey in Full Stack
          Development, building modern web applications and solving real-world
          problems.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">

        {/* Center Line */}
        <div className="absolute left-5 md:left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-gradient-to-b from-purple-500 via-violet-500 to-cyan-400 rounded-full" />

        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`relative flex mb-20 ${
              index % 2 === 0 ? "md:justify-start" : "md:justify-end"
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-20">
              <div className="w-16 h-16 rounded-full border-4 border-[#8245ec] bg-white shadow-[0_0_25px_rgba(130,69,236,0.5)] overflow-hidden flex items-center justify-center">
                <img
                  src={experience.img}
                  alt={experience.company}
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
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {experience.role}
                  </h3>

                  <h4 className="text-[#c084fc] font-semibold mt-1">
                    {experience.company}
                  </h4>

                  <p className="text-gray-500 text-sm mt-1">
                    {experience.date}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="mt-5 text-gray-400 leading-7">
                {experience.desc}
              </p>

              {/* Skills */}
              <div className="mt-6">
                <h5 className="font-semibold text-white mb-3">
                  Skills
                </h5>

                <div className="flex flex-wrap gap-2">
                  {experience.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="
                        px-3
                        py-1.5
                        rounded-full
                        text-xs
                        font-medium
                        bg-[#8245ec]/20
                        text-purple-300
                        border
                        border-[#8245ec]/40
                        hover:bg-[#8245ec]
                        hover:text-white
                        transition-all
                        duration-300
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;