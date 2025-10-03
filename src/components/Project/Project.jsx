import React, { useState, useEffect } from "react";
import { projects } from "../../constants";

const Project = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (selectedProject !== null) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [selectedProject]);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section
      id="project"
      className="py-16 px-4 sm:px-[5vw] lg:px-[10vw] font-sans relative"
    >
      {/* Section Title */}
      <div className="text-center mb-10 sm:mb-16 max-w-screen-lg mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-20 sm:w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-base sm:text-lg font-semibold max-w-3xl mx-auto">
          A showcase of the projects I have projected on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-screen-lg mx-auto">
        {visibleProjects.map((project) => (
          <div
            key={project.id}
            role="button"
            tabIndex={0}
            onClick={() => handleOpenModal(project)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleOpenModal(project);
              }
            }}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="p-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-gray-500 mb-4 pt-4 line-clamp-3">
                {project.description}
              </p>
              <div className="mb-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Projects Button */}
      <div className="flex justify-center mt-10 max-w-screen-lg mx-auto">
        {projects.length > 3 && (
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="bg-purple-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-purple-800 transition"
          >
            {showAll ? "Show Less" : "View All Projects"}
          </button>
        )}
      </div>

      {/* Modal Container with PURPLE BORDER */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 px-2">
          <div
            className="
              bg-gray-900 rounded-xl shadow-2xl max-w-2xl w-full p-6 sm:p-8
              relative flex flex-col items-center max-h-[90vh] overflow-y-auto
              border-2 border-purple-700
              scrollbar-thin scrollbar-thumb-purple-700 scrollbar-track-gray-700
            "
            style={{
              scrollbarColor: "#504f52ff #ffffffff",
              scrollbarWidth: "thin",
            }}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-6 right-6 sm:right-8 text-gray-200 text-2xl sm:text-3xl font-bold hover:text-purple-400"
              aria-label="Close"
            >
              &times;
            </button>

            {/* Project Image */}
            {selectedProject.image && (
              <div className="w-full flex justify-center mb-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="object-contain max-h-56 sm:max-h-60 w-full rounded-lg shadow"
                />
              </div>
            )}

            {/* Title */}
            <h3 className="w-full text-center text-2xl sm:text-3xl font-bold text-white mb-4">
              {selectedProject.title}
            </h3>

            {/* Description */}
            <p className="w-full text-left text-gray-300 mb-8 text-base sm:text-lg leading-relaxed">
              {selectedProject.description}
            </p>

            {/* Skills / Tags */}
            <div className="w-full mb-6">
              <div className="font-bold mb-2 text-gray-100">Skills:</div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-purple-800/80 text-xs font-semibold text-white rounded-full px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* View Code Button */}
            <div className="w-full flex justify-center">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-purple-800 text-gray-200 px-6 py-2 rounded-xl text-base sm:text-lg font-semibold transition"
              >
                View Code
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Project;
