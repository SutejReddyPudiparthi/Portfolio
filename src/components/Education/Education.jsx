import React from "react";
import { education } from "../../constants"; // Import the education data

const Education = () => {
  return (
    <section
      id="education"
      className="py-16 px-4 sm:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient"
    >
      {/* Section Title */}
      <div className="text-center mb-10 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-20 sm:w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-base sm:text-lg font-semibold">
          My education has been a journey of learning and development. Here are
          the details of my academic background
        </p>
      </div>

      {/* Education Entries */}
      <div className="flex flex-col gap-8">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="
              w-full max-w-lg mx-auto bg-gray-900 border border-white p-4 sm:p-6 rounded-2xl shadow-lg
              shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-all duration-700
              hover:scale-105 hover:border-purple-500 hover:shadow-[0_0_20px_2px_rgba(130,69,236,0.45)]
            "
          >
            {/* School/College Name (left) + Date (right) */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {edu.school}
              </h3>
              <p className="text-sm text-gray-500 mt-1 sm:mt-0">{edu.date}</p>
            </div>

            {/* Degree (if exists) */}
            {edu.degree && (
              <p className="text-md text-gray-300 mt-1">{edu.degree}</p>
            )}

            {/* Grade */}
            <p className="mt-3 text-gray-400 font-bold">Grade: {edu.grade}</p>

            {/* Description */}
            <p className="mt-2 text-gray-400">{edu.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
