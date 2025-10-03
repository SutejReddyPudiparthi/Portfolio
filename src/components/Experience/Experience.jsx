import React, { useState, useEffect } from "react";
import { experiences } from "../../constants"; // Or wherever your data comes from

const Experience = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (selected !== null) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [selected]);

  const handleCardClick = (idx) => setSelected(idx);
  const handleModalClose = () => setSelected(null);

  return (
    <section
      id="experience"
      className="py-16 px-4 sm:px-[4vw] lg:px-[8vw] bg-gradient-to-br from-gray-900 to-gray-800 font-sans"
    >
      <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 sm:mb-8 text-center">
        EXPERIENCE
      </h2>

      {/* Cards container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {experiences.map((exp, idx) => (
          <div
            key={exp.id}
            className="
              w-full max-w-xs bg-gray-900 rounded-2xl shadow-lg border border-white py-4 px-4 sm:px-6 cursor-pointer
              transition-all duration-500 hover:scale-105
              hover:shadow-[0_0_0_4px_rgba(130,69,236,0.4),0_4px_20px_rgba(130,69,236,0.28)]
              hover:border-purple-500
            "
            style={{ minHeight: "185px" }}
            onClick={() => handleCardClick(idx)}
          >
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-white break-words whitespace-normal">
                {exp.role}
              </h3>
              <h4 className="text-md text-gray-400 mb-3">
                {exp.company || ""}
              </h4>
              <div className="text-sm text-gray-500 mb-3">{exp.date}</div>
              {/* Two-line truncated description */}
              <p className="text-gray-300 line-clamp-5">{exp.desc}</p>
            </div>
            <div className="mt-4">
              <h5 className="font-medium text-white">Skills:</h5>
              <ul className="flex flex-wrap gap-1">
                {exp.skills.map((skill, i) => (
                  <li
                    key={i}
                    className="bg-purple-700 text-gray-100 px-2 py-1 text-xs rounded-lg border border-gray-600"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for full description */}
      {selected !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="relative bg-gray-900 p-4 sm:p-8 rounded-2xl border border-purple-700 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-700 scrollbar-track-gray-700">
            <button
              className="absolute top-2 right-3 text-xl font-bold text-white"
              onClick={handleModalClose}
            >
              &times;
            </button>
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">
              {experiences[selected].role}
            </h3>
            <h4 className="text-md text-gray-400 mb-3">
              {experiences[selected].company || ""}
            </h4>
            <div className="text-sm text-gray-500 mb-3">
              {experiences[selected].date}
            </div>
            <div className="text-gray-300 whitespace-pre-line text-justify mb-6">
              {experiences[selected].desc}
            </div>
            <div className="mt-4">
              <h5 className="font-medium text-white mb-2">Skills:</h5>
              <ul className="flex flex-wrap gap-2 mb-6">
                {experiences[selected].skills.map((skill, i) => (
                  <li
                    key={i}
                    className="bg-purple-700 text-gray-100 px-3 py-1 text-xs rounded-lg border border-gray-600"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
