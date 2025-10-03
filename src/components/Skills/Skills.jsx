import React from "react";
import { SkillsInfo } from "../../constants";

const Skills = () => (
  <section
    id="skills"
    className="py-16 sm:py-20 px-4 sm:px-[4vw] lg:px-[8vw] font-sans bg-skills-gradient clip-path-custom"
  >
    {/* Section Title */}
    <div className="text-center mb-8">
      <h2 className="text-2xl sm:text-4xl font-bold text-white">SKILLS</h2>
      <div className="w-20 sm:w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>
      <p className="text-gray-400 mt-4 text-sm sm:text-lg font-semibold max-w-2xl mx-auto">
        A collection of my technical skills and expertise honed through various
        projects and experiences
      </p>
    </div>

    {/* Skill Categories */}
    <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-8 justify-center">
      {SkillsInfo.map((category) => (
        <div
          key={category.title}
          className="bg-gray-900 backdrop-blur-md px-4 sm:px-6 py-6 sm:py-8 mb-6 w-full sm:w-1/2 lg:w-[45%] rounded-2xl border border-white shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]"
        >
          <h3 className="text-lg sm:text-2xl font-semibold text-gray-400 mb-4 text-center">
            {category.title}
          </h3>

          {/* Skill Items - 2 per row for better fit */}
          <div className="grid grid-cols-2 gap-4 items-center w-full">
            {category.skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center justify-start bg-transparent border-2 border-gray-700 rounded-3xl py-2 px-4 transition-all duration-300 ease-in-out hover:border-[#8245ec] hover:bg-[#191232] hover:scale-105 cursor-pointer w-full"
              >
                <img
                  src={skill.logo}
                  alt={`${skill.name} logo`}
                  className="w-6 h-6 sm:w-8 sm:h-8 mr-2"
                />
                <span className="text-xs sm:text-sm text-gray-300 font-medium break-words whitespace-normal flex-1 text-left">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
